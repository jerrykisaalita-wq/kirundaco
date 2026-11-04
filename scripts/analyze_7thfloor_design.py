import requests
import re
import json
from pathlib import Path
from bs4 import BeautifulSoup

OUT_DIR = Path(r"g:\law website\reference_7thfloor")
css_url = "https://cdn.prod.website-files.com/644fb180a47311e9e4233461/css/7thfloor-com-au.webflow.shared.5e8df1237.css"

r = requests.get(css_url)
(OUT_DIR / "style.css").write_text(r.text, encoding="utf-8")
print(f"Downloaded CSS: {len(r.text)} chars")

# Extract font families
font_families = set(re.findall(r'font-family:\s*([^;]+);', r.text, re.IGNORECASE))
print("\n=== Font Families ===")
for f in font_families:
    print(f"  - {f.strip()}")

# Extract hex colors
colors = set(re.findall(r'#(?:[0-9a-fA-F]{3}){1,2}\b', r.text))
print("\n=== Hex Colors ===")
print(sorted(colors))

# Check fonts loaded in HTML
html = (OUT_DIR / "home.html").read_text(encoding="utf-8")
soup = BeautifulSoup(html, "html.parser")
fonts = [link['href'] for link in soup.find_all('link') if 'font' in link.get('href', '').lower()]
print("\n=== Linked Fonts ===")
for f in fonts:
    print(f"  - {f}")

# Check @font-face in CSS
font_faces = re.findall(r'@font-face\s*\{([^}]+)\}', r.text)
print(f"\n=== @font-face rules ({len(font_faces)}) ===")
for ff in font_faces:
    print("-" * 20)
    print(ff.strip())

