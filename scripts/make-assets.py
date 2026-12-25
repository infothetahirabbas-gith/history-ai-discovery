#!/usr/bin/env python3
"""Generate brand identity v2 assets locally with PIL.

Mark: monogram H formed by two classical columns with capitals and bases,
joined by a timeline arc with era ticks, inside an artefact ring.
Palette: ink #0B0E13, antique gold #C6A15B, gold bright #E3C888,
parchment #F4EEE1, heritage teal #3E7C74 (sparing).
"""
import math, os
from PIL import Image, ImageDraw, ImageFont

OUT = os.path.join(os.path.dirname(__file__), "..", "public")
INK = (11, 14, 19); GOLD = (198, 161, 91); GOLD_B = (227, 200, 136)
PARCH = (244, 238, 225); TEAL = (62, 124, 116); CREAM = (251, 247, 236)

def font(size, bold=False):
    paths = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for p in paths:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def mark(size, bg=True):
    s = size * 4
    img = Image.new("RGBA", (s, s), INK + (255,) if bg else (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    c = s / 2
    # artefact ring
    r = 0.43 * s
    d.ellipse([c - r, c - r, c + r, c + r], outline=GOLD, width=max(2, int(0.034 * s)))
    # timeline arc with era ticks across the upper half
    ra = 0.335 * s
    for i in range(25):
        a = math.radians(180 + i * 7.5)
        x1, y1 = c + ra * math.cos(a), c + ra * math.sin(a) + 0.10 * s
        x2, y2 = c + (ra + 0.028 * s) * math.cos(a), c + (ra + 0.028 * s) * math.sin(a) + 0.10 * s
        if y1 < c + 0.13 * s:
            d.line([x1, y1, x2, y2], fill=TEAL, width=max(1, int(0.014 * s)))
    # H columns with capitals and bases
    w = max(2, int(0.052 * s))
    for x in (c - 0.145 * s, c + 0.145 * s):
        d.line([x, c - 0.20 * s, x, c + 0.20 * s], fill=GOLD_B, width=w)
        d.line([x - 0.055 * s, c - 0.20 * s, x + 0.055 * s, c - 0.20 * s], fill=GOLD_B, width=w)
        d.line([x - 0.055 * s, c + 0.20 * s, x + 0.055 * s, c + 0.20 * s], fill=GOLD_B, width=w)
    # crossbar with discovery node
    d.line([c - 0.145 * s, c + 0.005 * s, c + 0.145 * s, c + 0.005 * s], fill=GOLD, width=w)
    nr = 0.05 * s
    d.ellipse([c - nr, c + 0.005 * s - nr, c + nr, c + 0.005 * s + nr], fill=INK, outline=GOLD_B, width=max(1, int(0.028 * s)))
    # star point on the ring
    sr = 0.034 * s
    d.ellipse([c - sr, c - r - sr, c + sr, c - r + sr], fill=GOLD)
    return img.resize((size, size), Image.LANCZOS)

os.makedirs(OUT, exist_ok=True)
mark(512).save(os.path.join(OUT, "icon-512.png"))
mark(192).save(os.path.join(OUT, "icon-192.png"))
mark(180).save(os.path.join(OUT, "apple-touch-icon.png"))
mark(32).save(os.path.join(OUT, "favicon-32x32.png"))
mark(16).save(os.path.join(OUT, "favicon-16x16.png"))
mark(256).save(os.path.join(OUT, "logo-mark.png"))
mark(64).save(os.path.join(OUT, "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])

svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<rect width="64" height="64" rx="14" fill="#0B0E13"/>
<circle cx="32" cy="32" r="27.5" fill="none" stroke="#C6A15B" stroke-width="2.2"/>
<path d="M13 40 A21 21 0 0 1 51 40" fill="none" stroke="#3E7C74" stroke-width="1.6" stroke-dasharray="2.5 3.5"/>
<g stroke="#E3C888" stroke-width="3" stroke-linecap="square">
<path d="M23 20 V45"/><path d="M41 20 V45"/>
<path d="M19.5 20 H26.5"/><path d="M37.5 20 H44.5"/>
<path d="M19.5 45 H26.5"/><path d="M37.5 45 H44.5"/>
</g>
<path d="M23 32.5 H41" stroke="#C6A15B" stroke-width="3"/>
<circle cx="32" cy="32.5" r="3.1" fill="#0B0E13" stroke="#E3C888" stroke-width="1.8"/>
<circle cx="32" cy="10.5" r="2.2" fill="#C6A15B"/>
</svg>
"""
open(os.path.join(OUT, "icon.svg"), "w").write(svg)
open(os.path.join(OUT, "logo.svg"), "w").write(svg)

# OG image 1200x630: brand lockup, tagline, gold rule, mark right.
og = Image.new("RGB", (1200, 630), INK)
d = ImageDraw.Draw(og)
for r in (430, 340, 250):
    d.ellipse([900 - r, 315 - r, 900 + r, 315 + r], outline=(58, 50, 34), width=2)
m = mark(320)
og.paste(m, (740, 155), m)
d.text((84, 128), "HISTORY /", font=font(74, True), fill=CREAM)
d.text((84, 214), "AI DISCOVERY", font=font(74, True), fill=GOLD_B)
d.rectangle([86, 322, 266, 330], fill=GOLD)
d.text((86, 356), "Discover the Past. Understand the Present.", font=font(33), fill=PARCH)
d.text((86, 416), "Civilizations | Archaeology | Discoveries | AI & History", font=font(25), fill=(198, 188, 166))
d.text((86, 520), "Evidence labelled. Uncertainty admitted.", font=font(24), fill=(156, 196, 188))
og.save(os.path.join(OUT, "og-image.png"))

manifest = """{
  "name": "History / AI Discovery",
  "short_name": "History AI",
  "description": "Discover the Past. Understand the Present. Civilizations, archaeology, discoveries and AI-assisted history, with evidence labelled.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0B0E13",
  "theme_color": "#0B0E13",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
"""
open(os.path.join(OUT, "site.webmanifest"), "w").write(manifest)
print("assets:", sorted(os.listdir(OUT)))
