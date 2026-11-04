import requests
from pathlib import Path

fonts_dir = Path(r"g:\law website\fonts")
fonts_dir.mkdir(parents=True, exist_ok=True)

fonts = {
    "Aeonik-Light.otf": "https://cdn.prod.website-files.com/644fb180a47311e9e4233461/646dfa9e1872393237559366_Aeonik-Light.otf",
    "Aeonik-Regular.otf": "https://cdn.prod.website-files.com/644fb180a47311e9e4233461/646dfa9e38e335bdc086f393_Aeonik-Regular.otf",
    "Aeonik-RegularItalic.otf": "https://cdn.prod.website-files.com/644fb180a47311e9e4233461/646dfa9e700064e1c0893ce2_Aeonik-RegularItalic.otf",
    "Aeonik-Medium.otf": "https://cdn.prod.website-files.com/644fb180a47311e9e4233461/646dfa9f7fbf9b8751b0a121_Aeonik-Medium.otf",
    "Aeonik-Bold.otf": "https://cdn.prod.website-files.com/644fb180a47311e9e4233461/646dfa9eb3e62d339f1c6f17_Aeonik-Bold.otf",
    "Aeonik-Black.otf": "https://cdn.prod.website-files.com/644fb180a47311e9e4233461/646dfa9e38e335bdc086f345_Aeonik-Black.otf",
}

print("=== Downloading Aeonik Font Weights ===")
for name, url in fonts.items():
    dest = fonts_dir / name
    if not dest.exists():
        r = requests.get(url, timeout=15)
        if r.status_code == 200:
            dest.write_bytes(r.content)
            print(f"Downloaded {name} ({len(r.content) // 1024} KB)")
        else:
            print(f"Failed {name}: {r.status_code}")
    else:
        print(f"Already exists: {name}")

# Also download key high-end architectural and editorial imagery from 7th Floor for the chambers vibe
ambient_dir = Path(r"g:\law website\images\chambers")
ambient_dir.mkdir(parents=True, exist_ok=True)

ambient_images = {
    "chambers-exterior-court.jpg": "https://cdn.prod.website-files.com/644fb180a47311e9e4233461/65019f20174a310119bb1d25_7-Wentworth-Selborne_Exterior_Law-Courts_02_Desktop%402x.jpg",
    "chambers-meeting-room.jpg": "https://cdn.prod.website-files.com/644fb180a47311e9e4233461/65019f0586ab78a7c9e8d89d_7-Wentworth-Selborne_The-Floor_Meeting-Room_05_Desktop%402x.jpg",
    "chambers-boardroom.jpg": "https://cdn.prod.website-files.com/644fb180a47311e9e4233461/6506dff3b1e3fcb7f05ff3ab_7-Wentworth-Selborne_The-Floor_Meeting-Room_10_Desktop%402x.jpg",
    "chambers-library.jpg": "https://cdn.prod.website-files.com/644fb180a47311e9e4233461/6506e056eea0aedf359924d9_7-Wentworth-Selborne_The-Floor_Meeting-Room_07_Desktop%402x.jpg",
    "chambers-streetscape.jpg": "https://cdn.prod.website-files.com/644fb180a47311e9e4233461/65019f1842146ec0dc9f0914_7-Wentworth-Selborne_Exterior_Streetscapes_05_Desktop%402x.jpg",
    "chambers-minimal.jpg": "https://cdn.prod.website-files.com/644fb180a47311e9e4233461/65019f00f165ae658fabee24_7-Wentworth-Selborne_The-Floor_Misc_04_Desktop%402x.jpg",
}

print("\n=== Downloading Editorial Chambers Assets ===")
for name, url in ambient_images.items():
    dest = ambient_dir / name
    if not dest.exists():
        try:
            r = requests.get(url, timeout=20)
            if r.status_code == 200:
                dest.write_bytes(r.content)
                print(f"Downloaded {name} ({len(r.content) // 1024} KB)")
        except Exception as e:
            print(f"Error {name}: {e}")
    else:
        print(f"Already exists: {name}")

print("\nAll fonts and assets ready.")

