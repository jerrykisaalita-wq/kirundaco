import requests
from bs4 import BeautifulSoup
import json
import re
from pathlib import Path

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'}
session = requests.Session()
session.headers.update(headers)

BASE_URL = "https://www.7thfloor.com.au"
OUT_DIR = Path(r"g:\law website\reference_7thfloor")
OUT_DIR.mkdir(parents=True, exist_ok=True)

core_pages = [
    "/",
    "/about-us",
    "/barristers",
    "/specialties",
    "/international",
    "/clerk",
    "/contact",
    "/readership",
    "/privacy-statement",
    "/barristers/adrian-galasso-sc"
]

page_data = {}

for p in core_pages:
    url = BASE_URL + p if p != "/" else BASE_URL
    print(f"Fetching {url}...")
    try:
        r = session.get(url, timeout=20)
        slug = p.strip("/").replace("/", "_") or "home"
        (OUT_DIR / f"{slug}.html").write_text(r.text, encoding="utf-8")
        
        soup = BeautifulSoup(r.text, "html.parser")
        title = soup.title.string.strip() if soup.title and soup.title.string else ""
        
        # stylesheets
        css_links = [link['href'] for link in soup.find_all('link', rel='stylesheet') if link.get('href')]
        
        # fonts
        font_links = [link['href'] for link in soup.find_all('link') if 'font' in link.get('href', '').lower()]
        
        # nav items
        nav = [a.get_text(strip=True) for a in soup.find_all('a', class_=lambda c: c and ('nav' in c or 'menu' in c))]
        
        page_data[slug] = {
            "title": title,
            "url": url,
            "css": css_links,
            "fonts": font_links,
            "h1": [h.get_text(strip=True) for h in soup.find_all('h1')],
            "h2": [h.get_text(strip=True) for h in soup.find_all('h2')][:10],
            "nav": nav[:10]
        }
    except Exception as e:
        print(f"Error {p}: {e}")

with open(OUT_DIR / "structure_summary.json", "w", encoding="utf-8") as f:
    json.dump(page_data, f, indent=2)

print("Saved structure summary.")

