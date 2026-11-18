"""Generate the PWA icons (icon-180.png, icon-192.png, icon-512.png).

The icons are binary, and the Project mirror is text, so the icons were never
mirrored and were lost to a reclaim. This script is the mirror's answer: the
icons are reproducible from it, so the PNGs never need backing up.

Design: an amber holocron (a square turned on its point) inside a thin ring on
the app's background colour. Deliberately original: no franchise logo or mark.

Run: python3 scripts/make-icons.py   (needs Pillow)
"""
import os
from PIL import Image, ImageDraw

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
BG = (10, 13, 22)
AMBER = (230, 180, 80)
AMBER_DIM = (138, 111, 55)
KYBER = (111, 198, 214)


def icon(size):
    s = size * 4  # draw large, downsample for clean edges
    im = Image.new("RGB", (s, s), BG)
    d = ImageDraw.Draw(im)
    c = s / 2
    r = s * 0.40
    d.ellipse([c - r, c - r, c + r, c + r], outline=AMBER_DIM, width=max(2, s // 64))
    h = s * 0.27
    d.polygon([(c, c - h), (c + h, c), (c, c + h), (c - h, c)], fill=AMBER)
    h2 = h * 0.42
    d.polygon([(c, c - h2), (c + h2, c), (c, c + h2), (c - h2, c)], fill=BG)
    k = s * 0.035
    d.ellipse([c - k, c - k, c + k, c + k], fill=KYBER)
    return im.resize((size, size), Image.LANCZOS)


for n in (180, 192, 512):
    path = os.path.join(ROOT, "icon-%d.png" % n)
    icon(n).save(path, optimize=True)
    print("wrote", os.path.relpath(path, ROOT))
