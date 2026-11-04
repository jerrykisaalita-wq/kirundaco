import sys
sys.stdout.reconfigure(encoding='utf-8')
import re
from bs4 import BeautifulSoup
from pathlib import Path

OUT_DIR = Path(r"g:\law website\reference_7thfloor")

def inspect_page(name):
    p = OUT_DIR / f"{name}.html"
    if not p.exists(): return
    soup = BeautifulSoup(p.read_text(encoding="utf-8"), "html.parser")
    
    # Header / Navigation
    nav = soup.find("div", class_=lambda c: c and "nav" in c) or soup.find("nav")
    nav_links = []
    if nav:
        for a in nav.find_all("a"):
            txt = a.get_text(strip=True)
            href = a.get("href", "")
            if txt:
                nav_links.append({"text": txt, "href": href})
                
    # Footer
    footer = soup.find("footer") or soup.find("div", class_=lambda c: c and "footer" in c)

    # Unique major sections
    components = []
    for tag in soup.find_all(class_=re.compile(r'(_component|_section|section_|hero\d+)')):
        c_name = tag.get("class", [""])[0]
        h = [heading.get_text(strip=True) for heading in tag.find_all(["h1", "h2", "h3", "h4"])]
        if c_name not in [c["name"] for c in components]:
            components.append({
                "name": c_name,
                "headings": h[:4]
            })

    print(f"================ {name} ================")
    print(f"Title: {soup.title.string.strip() if soup.title else ''}")
    print(f"Nav links: {[l['text'] for l in nav_links]}")
    print("Components:")
    for c in components[:10]:
        print(f"  - {c['name']} -> {c['headings']}")
    print()

for page in ["home", "about-us", "barristers", "specialties", "international", "clerk", "contact", "readership", "barristers_adrian-galasso-sc"]:
    inspect_page(page)
