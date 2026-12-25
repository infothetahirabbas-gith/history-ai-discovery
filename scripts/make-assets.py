#!/usr/bin/env python3
"""Generate original logo, favicon set and OG image locally with PIL."""
import math, os
from PIL import Image, ImageDraw, ImageFont

OUT = os.path.join(os.path.dirname(__file__), "..", "public")
INK = (7, 11, 20); BRONZE = (201, 150, 46); GOLD = (240, 207, 126)
PARCH = (247, 241, 227); TEAL = (31, 122, 114)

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
    d.ellipse([c - .45*s, c - .45*s, c + .45*s, c + .45*s], outline=BRONZE, width=max(2, int(.045*s)))
    # dashed inner ring (timeline ticks)
    for i in range(36):
        a1 = math.radians(i * 10); a2 = math.radians(i * 10 + 5)
        r = .335 * s
        d.line([c + r*math.cos(a1), c + r*math.sin(a1), c + r*math.cos(a2), c + r*math.sin(a2)],
               fill=BRONZE, width=max(1, int(.018*s)))
    # pyramid / artefact triangle
    d.line([(c - .19*s, c + .20*s), (c, c - .20*s), (c + .19*s, c + .20*s), (c - .19*s, c + .20*s)],
           fill=GOLD, width=max(2, int(.05*s)), joint="curve")
    d.line([(c - .10*s, c + .055*s), (c + .10*s, c + .055*s)], fill=GOLD, width=max(2, int(.04*s)))
    # discovery star at top
    d.ellipse([c - .045*s, c - .405*s, c + .045*s, c - .315*s], fill=TEAL)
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
<rect width="64" height="64" rx="12" fill="#070b14"/>
<circle cx="32" cy="32" r="27" fill="none" stroke="#c9962e" stroke-width="3"/>
<circle cx="32" cy="32" r="20" fill="none" stroke="#c9962e" stroke-width="1.4" stroke-dasharray="3 4"/>
<path d="M20 44 L32 18 L44 44 Z" fill="none" stroke="#f0cf7e" stroke-width="3" stroke-linejoin="round"/>
<path d="M25.5 35 H38.5" stroke="#f0cf7e" stroke-width="2.4"/>
<circle cx="32" cy="9" r="3" fill="#1f7a72"/>
</svg>
"""
open(os.path.join(OUT, "icon.svg"), "w").write(svg)
open(os.path.join(OUT, "logo.svg"), "w").write(svg)

# OG image 1200x630
og = Image.new("RGB", (1200, 630), INK)
d = ImageDraw.Draw(og)
for r, col in [(420, (26, 39, 66)), (330, (20, 31, 54)), (240, (16, 25, 44))]:
    d.ellipse([880 - r, 315 - r, 880 + r, 315 + r], outline=BRONZE, width=2)
og.paste(mark(300), (730, 165), mark(300))
d.text((80, 150), "HISTORY /", font=font(76, True), fill=PARCH)
d.text((80, 240), "AI DISCOVERY", font=font(76, True), fill=GOLD)
d.text((82, 350), "How the Past Is Found, Read and Proven", font=font(34), fill=PARCH)
d.text((82, 410), "Civilizations | Archaeology | Discoveries | AI & History", font=font(26), fill=(196, 180, 150))
d.rectangle([80, 480, 260, 488], fill=BRONZE)
og.save(os.path.join(OUT, "og-image.png"))

manifest = """{
  "name": "History / AI Discovery",
  "short_name": "History AI",
  "description": "How the past is found, read and proven: civilizations, archaeology, discoveries and AI-assisted history.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#070b14",
  "theme_color": "#070b14",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
"""
open(os.path.join(OUT, "site.webmanifest"), "w").write(manifest)
print("assets:", sorted(os.listdir(OUT)))
