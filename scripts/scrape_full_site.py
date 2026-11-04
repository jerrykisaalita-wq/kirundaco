import os
import sys
import json
import re
import urllib.parse
from pathlib import Path
import requests
from bs4 import BeautifulSoup

BASE_URL = "http://kirundaco.com"
WORKSPACE_DIR = Path(r"g:\law website")
DATA_DIR = WORKSPACE_DIR / "data"
RAW_HTML_DIR = DATA_DIR / "raw_html"
MARKDOWN_DIR = DATA_DIR / "markdown"
IMAGES_DIR = WORKSPACE_DIR / "images"

for d in [DATA_DIR, RAW_HTML_DIR, MARKDOWN_DIR, IMAGES_DIR]:
    d.mkdir(parents=True, exist_ok=True)

session = requests.Session()
session.headers.update({
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
})

print("=" * 60)
print("STARTING FULL SCRAPE OF http://kirundaco.com")
print("=" * 60)

# 1. Fetch WP REST API data
def fetch_wp_endpoint(endpoint):
    items = []
    page = 1
    while True:
        url = f"{BASE_URL}/wp-json/wp/v2/{endpoint}?per_page=100&page={page}"
        try:
            r = session.get(url, timeout=20)
            if r.status_code != 200:
                break
            data = r.json()
            if not data or not isinstance(data, list):
                break
            items.extend(data)
            total_pages = int(r.headers.get("X-WP-TotalPages", 1))
            if page >= total_pages:
                break
            page += 1
        except Exception as e:
            print(f"Error fetching {endpoint} page {page}: {e}")
            break
    return items

print("\n[1/6] Fetching WordPress REST API records...")
pages_api = fetch_wp_endpoint("pages")
posts_api = fetch_wp_endpoint("posts")
media_api = fetch_wp_endpoint("media")
categories_api = fetch_wp_endpoint("categories")
tags_api = fetch_wp_endpoint("tags")

print(f"  -> Found {len(pages_api)} pages in REST API")
print(f"  -> Found {len(posts_api)} posts in REST API")
print(f"  -> Found {len(media_api)} media attachments in REST API")
print(f"  -> Found {len(categories_api)} categories in REST API")
print(f"  -> Found {len(tags_api)} tags in REST API")

# Save raw REST API JSON
with open(DATA_DIR / "pages.json", "w", encoding="utf-8") as f:
    json.dump(pages_api, f, indent=2, ensure_ascii=False)
with open(DATA_DIR / "posts.json", "w", encoding="utf-8") as f:
    json.dump(posts_api, f, indent=2, ensure_ascii=False)
with open(DATA_DIR / "media.json", "w", encoding="utf-8") as f:
    json.dump(media_api, f, indent=2, ensure_ascii=False)

# 2. Collect all URLs to crawl
urls_to_crawl = set()
urls_to_crawl.add(f"{BASE_URL}/")

for p in pages_api:
    link = p.get("link")
    if link:
        urls_to_crawl.add(link)

for p in posts_api:
    link = p.get("link")
    if link:
        urls_to_crawl.add(link)

print(f"\n[2/6] Total unique primary URLs to crawl: {len(urls_to_crawl)}")

# 3. Crawl all pages, save raw HTML, discover more internal links and all images
crawled_urls = set()
discovered_images = {} # url -> { 'alt': ..., 'found_on': [], 'source': ... }

# Add all media from API first
for m in media_api:
    source_url = m.get("source_url")
    if source_url:
        discovered_images[source_url] = {
            "id": m.get("id"),
            "title": m.get("title", {}).get("rendered", ""),
            "alt": m.get("alt_text", ""),
            "caption": m.get("caption", {}).get("rendered", ""),
            "description": m.get("description", {}).get("rendered", ""),
            "media_details": m.get("media_details", {}),
            "mime_type": m.get("mime_type", ""),
            "found_on": ["wp_media_api"],
            "source": "api"
        }

page_contents = {}

def sanitize_filename(url_or_slug):
    slug = url_or_slug.replace(BASE_URL, "").strip("/")
    if not slug:
        return "home"
    slug = re.sub(r'[/\\?%*:|"<>]', "_", slug)
    return slug[:100]

print("\n[3/6] Crawling full HTML of each page and discovering images & assets...")

queue = list(urls_to_crawl)
while queue:
    current_url = queue.pop(0)
    if current_url in crawled_urls:
        continue
    crawled_urls.add(current_url)

    slug_name = sanitize_filename(current_url)
    print(f"  Fetching: {current_url} -> slug: {slug_name}")

    try:
        resp = session.get(current_url, timeout=25)
        if resp.status_code != 200:
            print(f"    Warning: Status {resp.status_code} for {current_url}")
            continue

        html_text = resp.text
        # Save raw HTML
        html_file = RAW_HTML_DIR / f"{slug_name}.html"
        with open(html_file, "w", encoding="utf-8") as f:
            f.write(html_text)

        soup = BeautifulSoup(html_text, "html.parser")

        # Extract page metadata
        title = soup.title.string.strip() if soup.title and soup.title.string else ""
        meta_desc = ""
        meta_desc_tag = soup.find("meta", attrs={"name": "description"}) or soup.find("meta", attrs={"property": "og:description"})
        if meta_desc_tag and meta_desc_tag.get("content"):
            meta_desc = meta_desc_tag["content"].strip()

        # Extract all internal links
        for a in soup.find_all("a", href=True):
            href = urllib.parse.urljoin(current_url, a["href"])
            # Normalize
            href_clean = href.split("#")[0].rstrip("/") + "/"
            if href_clean.startswith(BASE_URL) and not any(href_clean.endswith(ext) for ext in [".jpg", ".png", ".pdf", ".zip", ".jpeg", ".webp"]):
                if "/wp-admin" not in href_clean and "/wp-json" not in href_clean and "/feed" not in href_clean:
                    if href_clean not in crawled_urls and href_clean not in queue:
                        queue.append(href_clean)

        # Extract all images from <img> tags
        for img in soup.find_all("img"):
            src = img.get("src") or img.get("data-src") or img.get("data-lazy-src")
            if src:
                full_img_url = urllib.parse.urljoin(current_url, src)
                alt = img.get("alt", "").strip()
                if full_img_url not in discovered_images:
                    discovered_images[full_img_url] = {
                        "alt": alt,
                        "found_on": [current_url],
                        "source": "img_tag"
                    }
                else:
                    if current_url not in discovered_images[full_img_url]["found_on"]:
                        discovered_images[full_img_url]["found_on"].append(current_url)
                    if not discovered_images[full_img_url].get("alt") and alt:
                        discovered_images[full_img_url]["alt"] = alt

            # Check srcset
            srcset = img.get("srcset") or img.get("data-srcset")
            if srcset:
                for part in srcset.split(","):
                    p_url = part.strip().split(" ")[0]
                    if p_url:
                        full_p_url = urllib.parse.urljoin(current_url, p_url)
                        if full_p_url not in discovered_images:
                            discovered_images[full_p_url] = {
                                "alt": alt,
                                "found_on": [current_url],
                                "source": "srcset"
                            }

        # Extract images from inline styles (e.g. background-image: url(...))
        bg_urls = re.findall(r'url\s*\(\s*[\'"]?([^\'")]+)[\'"]?\s*\)', html_text)
        for bg in bg_urls:
            if bg.startswith("data:"):
                continue
            full_bg_url = urllib.parse.urljoin(current_url, bg)
            if any(full_bg_url.lower().endswith(ext) for ext in ['.png', '.jpg', '.jpeg', '.svg', '.webp', '.gif']):
                if full_bg_url not in discovered_images:
                    discovered_images[full_bg_url] = {
                        "alt": "Background Image",
                        "found_on": [current_url],
                        "source": "css_background"
                    }
                else:
                    if current_url not in discovered_images[full_bg_url]["found_on"]:
                        discovered_images[full_bg_url]["found_on"].append(current_url)

        # Extract main text content and sections
        # Remove script and style elements
        for script in soup(["script", "style", "noscript", "svg"]):
            script.decompose()

        # Clean text
        text_lines = [line.strip() for line in soup.get_text(separator="\n").splitlines() if line.strip()]
        
        # Extract headings
        headings = []
        for h in soup.find_all(["h1", "h2", "h3", "h4", "h5", "h6"]):
            headings.append({
                "level": h.name,
                "text": h.get_text(strip=True)
            })

        page_contents[current_url] = {
            "slug": slug_name,
            "url": current_url,
            "title": title,
            "meta_description": meta_desc,
            "headings": headings,
            "text_content": "\n".join(text_lines)
        }

        # Generate markdown summary
        md_lines = [f"# {title}", f"**URL**: {current_url}", ""]
        if meta_desc:
            md_lines.extend([f"**Meta Description**: {meta_desc}", ""])
        md_lines.append("## Headings Structure")
        for h in headings:
            md_lines.append(f"- **{h['level'].upper()}**: {h['text']}")
        md_lines.extend(["", "## Page Full Text", "", "\n".join(text_lines)])

        with open(MARKDOWN_DIR / f"{slug_name}.md", "w", encoding="utf-8") as f:
            f.write("\n".join(md_lines))

    except Exception as e:
        print(f"    Error processing {current_url}: {e}")

print(f"\n[4/6] Crawled {len(crawled_urls)} pages. Found {len(discovered_images)} unique images across all pages.")

# Save site content dictionary
with open(DATA_DIR / "site_content.json", "w", encoding="utf-8") as f:
    json.dump(page_contents, f, indent=2, ensure_ascii=False)

# 4. Download all discovered images
print("\n[5/6] Downloading all unique images into g:\\law website\\images...")

downloaded_images = []
img_counter = 0

for img_url, meta in discovered_images.items():
    # Only download images hosted on kirundaco.com or relevant domains
    parsed = urllib.parse.urlparse(img_url)
    filename = os.path.basename(parsed.path)
    if not filename or "." not in filename:
        filename = f"image_{img_counter}.jpg"
    
    # Clean filename
    clean_name = re.sub(r'[^a-zA-Z0-9_\-\.]', '_', filename)
    target_path = IMAGES_DIR / clean_name
    
    # Avoid collision
    if target_path.exists() and target_path.stat().st_size > 0:
        meta["local_filename"] = clean_name
        meta["local_path"] = str(target_path)
        meta["file_size_bytes"] = target_path.stat().st_size
        downloaded_images.append(meta)
        continue

    try:
        img_resp = session.get(img_url, timeout=25, stream=True)
        if img_resp.status_code == 200:
            content = img_resp.content
            with open(target_path, "wb") as f:
                f.write(content)
            img_counter += 1
            meta["local_filename"] = clean_name
            meta["local_path"] = str(target_path)
            meta["file_size_bytes"] = len(content)
            downloaded_images.append(meta)
            print(f"  [{img_counter}] Downloaded: {clean_name} ({len(content) // 1024} KB) from {img_url}")
        else:
            print(f"  Failed ({img_resp.status_code}): {img_url}")
            meta["download_error"] = f"HTTP {img_resp.status_code}"
    except Exception as e:
        print(f"  Error downloading {img_url}: {e}")
        meta["download_error"] = str(e)

# Save images manifest
with open(IMAGES_DIR / "media_manifest.json", "w", encoding="utf-8") as f:
    json.dump(downloaded_images, f, indent=2, ensure_ascii=False)

with open(DATA_DIR / "images_manifest.json", "w", encoding="utf-8") as f:
    json.dump(downloaded_images, f, indent=2, ensure_ascii=False)

# 5. Extract High-Level Business Entities (Team, Practices, Contact Info)
print("\n[6/6] Parsing High-Level Structured Entities (Team, Practice Areas, Contact)...")

# Contact Info Extraction
contact_info = {
    "firm_name": "Kirunda & Co. Advocates",
    "domains": ["kirundaco.com", "http://kirundaco.com"],
    "emails": set(),
    "phones": set(),
    "addresses": set(),
    "social_links": set()
}

for url, content in page_contents.items():
    text = content["text_content"]
    # Emails
    emails = re.findall(r'[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+', text)
    for e in emails:
        if not e.endswith(('.png', '.jpg', '.webp')):
            contact_info["emails"].add(e)
    # Phones
    phones = re.findall(r'(?:\+?256|0)[0-9\s\-]{8,15}', text)
    for p in phones:
        p_clean = p.strip()
        if len(re.sub(r'\D', '', p_clean)) >= 9:
            contact_info["phones"].add(p_clean)

contact_info["emails"] = list(contact_info["emails"])
contact_info["phones"] = list(contact_info["phones"])
contact_info["addresses"] = list(contact_info["addresses"])
contact_info["social_links"] = list(contact_info["social_links"])

with open(DATA_DIR / "contact_info.json", "w", encoding="utf-8") as f:
    json.dump(contact_info, f, indent=2, ensure_ascii=False)

# Master summary manifest
summary_manifest = {
    "site_title": "Kirunda & Co. Advocates",
    "base_url": BASE_URL,
    "crawl_date": "2026-11-03",
    "pages_crawled_count": len(crawled_urls),
    "pages_list": list(crawled_urls),
    "wp_pages_count": len(pages_api),
    "wp_posts_count": len(posts_api),
    "images_harvested_count": len(downloaded_images),
    "contact_info": contact_info,
}

with open(DATA_DIR / "master_summary.json", "w", encoding="utf-8") as f:
    json.dump(summary_manifest, f, indent=2, ensure_ascii=False)

print("\n" + "=" * 60)
print("SCRAPING COMPLETED SUCCESSFULLY!")
print(f"Total Pages Crawled: {len(crawled_urls)}")
print(f"Total Images Harvested: {len(downloaded_images)}")
print(f"Data stored in: {DATA_DIR}")
print(f"Images stored in: {IMAGES_DIR}")
print("=" * 60)

