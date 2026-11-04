import requests

routes = [
    '/',
    '/about-us',
    '/barristers',
    '/barristers/robert-kirunda',
    '/barristers/olga-karungi',
    '/specialties',
    '/international',
    '/clerk',
    '/readership',
    '/contact',
    '/insights',
    '/insights/the-flight-disruptions-puzzle-a-guide-to-passenger-rights-and-airline-obligations',
    '/privacy-statement',
    '/fonts/Aeonik-Regular.otf',
    '/images/1-2.png',
    '/images/cropped-Kirunda-Co.-logo-black-and-white.pdf.png',
    '/images/chambers/chambers-boardroom.jpg',
    '/images/lady_justice.png',
    '/models/lady_justice.glb'
]

print("=== Verifying Live Recreated Site on http://localhost:4173 ===")
all_pass = True
for r in routes:
    url = f"http://localhost:4173{r}"
    try:
        res = requests.get(url, timeout=5)
        status = res.status_code
        ctype = res.headers.get("content-type", "")
        size = len(res.content)
        ok = status == 200
        print(f"[{'PASS' if ok else 'FAIL'}] {r:<70} | Status: {status} | Size: {size:>7} bytes")
        if not ok:
            all_pass = False
    except Exception as e:
        print(f"[ERR ] {r:<70} | Error: {e}")
        all_pass = False

print("\n" + "=" * 60)
if all_pass:
    print("ALL ROUTES, IMAGES, FONTS, AND PROFILE PAGES PASSED 100%!")
else:
    print("SOME CHECKS FAILED.")
print("=" * 60)

