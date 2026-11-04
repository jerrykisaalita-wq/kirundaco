import shutil
from pathlib import Path

WORKSPACE = Path(r"g:\law website")
PUBLIC_DIR = WORKSPACE / "public"
PUBLIC_FONTS = PUBLIC_DIR / "fonts"
PUBLIC_IMAGES = PUBLIC_DIR / "images"

PUBLIC_FONTS.mkdir(parents=True, exist_ok=True)
PUBLIC_IMAGES.mkdir(parents=True, exist_ok=True)

# Copy fonts
fonts_src = WORKSPACE / "fonts"
if fonts_src.exists():
    for f in fonts_src.glob("*.otf"):
        shutil.copy2(f, PUBLIC_FONTS / f.name)
        print(f"Copied font: {f.name}")

# Copy images
images_src = WORKSPACE / "images"
if images_src.exists():
    for f in images_src.glob("*.*"):
        if f.is_file() and not f.name.endswith(".json"):
            shutil.copy2(f, PUBLIC_IMAGES / f.name)
            print(f"Copied image: {f.name}")
            
    # Also copy chambers ambient images
    chambers_src = images_src / "chambers"
    if chambers_src.exists():
        chambers_dest = PUBLIC_IMAGES / "chambers"
        chambers_dest.mkdir(exist_ok=True)
        for f in chambers_src.glob("*.*"):
            shutil.copy2(f, chambers_dest / f.name)
            print(f"Copied chambers image: {f.name}")

print("Public assets setup complete.")

