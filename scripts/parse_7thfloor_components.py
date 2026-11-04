import sys
sys.stdout.reconfigure(encoding='utf-8')
from bs4 import BeautifulSoup
from pathlib import Path
import json

OUT_DIR = Path(r"g:\law website\reference_7thfloor")

def examine(name):
    p = OUT_DIR / f"{name}.html"
    soup = BeautifulSoup(p.read_text(encoding="utf-8"), "html.parser")
    print(f"\n==================== {name} ====================")
    
    # Text hierarchy
    main = soup.find("main") or soup.find("div", class_=lambda c: c and "main" in c) or soup.body
    texts = []
    for tag in main.find_all(["h1", "h2", "h3", "h4", "p", "a"]):
        txt = tag.get_text(strip=True)
        classes = ".".join(tag.get("class", []))
        if txt and len(txt) > 3 and not any(skip in txt for skip in ["Cookie", "P:+61", "swalker@"]):
            texts.append(f"<{tag.name} class='{classes}'> {txt[:100]}")
    
    print("\n".join(texts[:30]))

for page in ["about-us", "specialties", "clerk", "contact", "readership", "barristers_adrian-galasso-sc"]:
    examine(page)

