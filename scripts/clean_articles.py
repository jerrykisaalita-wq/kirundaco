import json
from pathlib import Path
from bs4 import BeautifulSoup

DATA_DIR = Path(r"g:\law website\data")

with open(DATA_DIR / "posts.json", encoding="utf-8") as f:
    raw_posts = json.load(f)

articles = []
for p in raw_posts:
    content_soup = BeautifulSoup(p.get("content", {}).get("rendered", ""), "html.parser")
    excerpt_soup = BeautifulSoup(p.get("excerpt", {}).get("rendered", ""), "html.parser")
    
    clean_content = content_soup.get_text(separator="\n").strip()
    clean_excerpt = excerpt_soup.get_text(strip=True)

    articles.append({
        "id": p.get("id"),
        "date": p.get("date"),
        "slug": p.get("slug"),
        "title": p.get("title", {}).get("rendered", ""),
        "link": p.get("link", ""),
        "excerpt": clean_excerpt,
        "content_text": clean_content,
        "categories": p.get("categories", []),
        "featured_media": p.get("featured_media", 0)
    })

with open(DATA_DIR / "articles.json", "w", encoding="utf-8") as f:
    json.dump(articles, f, indent=2, ensure_ascii=False)

print(f"Generated {len(articles)} clean articles into articles.json")

