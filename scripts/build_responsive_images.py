#!/usr/bin/env python3
"""Generate the smaller WebP copies that phones download.

The site is a static export, so nothing resizes images on request. This script
does it ahead of time: it finds every photo the marketing pages reference,
writes 480/800/1200/1600px copies to public/r/, and records them in
lib/responsiveImages.json (read by lib/responsiveImage.js).

Run it after adding or replacing a photo, then commit the result:

    pip install Pillow
    python3 scripts/build_responsive_images.py

Originals are never modified; browsers without WebP or srcset still get them.
"""
import json
import re
import shutil
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OUT = PUBLIC / "r"
MANIFEST = ROOT / "lib" / "responsiveImages.json"
WIDTHS = [480, 800, 1200, 1600]
QUALITY = 74

SOURCES = [
    *sorted((ROOT / "components").glob("*.jsx")),
    *sorted((ROOT / "app" / "(marketing)").rglob("page.jsx")),
    ROOT / "lib" / "galleryImages.js",
    ROOT / "lib" / "promoQuotes.js",
    ROOT / "lib" / "insights.js",
]
REFERENCE = re.compile(r'"(/[\w./-]+\.(?:webp|jpe?g))"')


def main():
    found = sorted({m for f in SOURCES for m in REFERENCE.findall(f.read_text())})
    if OUT.exists():
        shutil.rmtree(OUT)

    manifest = {}
    for src in found:
        path = PUBLIC / src.lstrip("/")
        if not path.exists():
            raise SystemExit(f"{src} is referenced but not in public/")
        image = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
        # The top size is the photo's own width, so nothing is ever upscaled.
        widths = [w for w in WIDTHS if w < image.width] + [min(image.width, WIDTHS[-1])]
        widths = sorted(set(widths))
        stem = src.rsplit(".", 1)[0]
        for width in widths:
            target = OUT / f"{stem.lstrip('/')}-{width}.webp"
            target.parent.mkdir(parents=True, exist_ok=True)
            height = round(image.height * width / image.width)
            image.resize((width, height), Image.LANCZOS).save(
                target, "WEBP", quality=QUALITY, method=6
            )
        manifest[src] = widths

    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")
    print(f"{len(manifest)} photos")


if __name__ == "__main__":
    main()
