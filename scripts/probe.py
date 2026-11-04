import requests
import json

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
s = requests.Session()
s.headers.update(headers)

endpoints = ['pages', 'posts', 'media', 'elementor_library', 'elementskit_template', 'nav_menu_item']

for ep in endpoints:
    url = f"http://kirundaco.com/wp-json/wp/v2/{ep}?per_page=100"
    try:
        r = s.get(url, timeout=15)
        total = r.headers.get("X-WP-Total", "unknown")
        total_pages = r.headers.get("X-WP-TotalPages", "unknown")
        print(f"=== Endpoint: {ep} (Status: {r.status_code}, Total: {total}, Pages: {total_pages}) ===")
        if r.status_code == 200:
            data = r.json()
            print(f"Items fetched: {len(data)}")
            for item in data[:10]:
                title = item.get("title", {}).get("rendered", "") if isinstance(item.get("title"), dict) else str(item.get("title"))
                link = item.get("link", "")
                slug = item.get("slug", "")
                source_url = item.get("source_url", "")
                print(f"  - [{item.get('id')}] {slug}: {title} | Link: {link or source_url}")
    except Exception as e:
        print(f"Error {ep}: {e}")

