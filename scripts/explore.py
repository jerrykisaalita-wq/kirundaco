import requests
from bs4 import BeautifulSoup
import json

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
s = requests.Session()
s.headers.update(headers)

# 1. Check pages
pages_res = s.get('http://kirundaco.com/wp-json/wp/v2/pages?per_page=100').json()
print("=== WP Pages ===")
for p in pages_res:
    print(f"[{p['id']}] slug: {p['slug']} | title: {p['title']['rendered']} | url: {p['link']}")

# 2. Check sitemaps
for sm in ['http://kirundaco.com/wp-sitemap.xml', 'http://kirundaco.com/sitemap.xml', 'http://kirundaco.com/robots.txt']:
    r = s.get(sm)
    print(f"Sitemap check {sm}: status {r.status_code}")
    if r.status_code == 200 and 'xml' in sm:
        print(r.text[:500])
    elif r.status_code == 200:
        print(r.text)

# 3. Fetch homepage HTML and extract navigation links
home_res = s.get('http://kirundaco.com/')
print(f"Homepage status: {home_res.status_code}")
soup = BeautifulSoup(home_res.text, 'html.parser')
links = set()
for a in soup.find_all('a', href=True):
    href = a['href']
    if 'kirundaco.com' in href or href.startswith('/'):
        links.add((href, a.get_text(strip=True)))

print("\n=== Navigation / Internal Links on Homepage ===")
for href, text in sorted(links):
    print(f"{text} -> {href}")

