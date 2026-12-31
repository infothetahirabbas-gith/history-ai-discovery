#!/usr/bin/env python3
"""Generate brand thumbnails for daily articles. Usage: make-thumbnails.py <articles.json>
Each article needs slug, title, category, era, thumbnail {src, alt}. Output PNG 1200x630 in public/thumbnails/."""
import json, math, os, sys, textwrap
from PIL import Image, ImageDraw, ImageFont

INK = (11, 14, 19); GOLD = (198, 161, 91); GOLD_L = (227, 200, 136)
PARCH = (244, 238, 225); TEAL = (62, 124, 116); RUST = (168, 91, 56)
SERIF = "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
SANSB = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
ROOT = os.path.join(os.path.dirname(__file__), "..")

def font(p, s): return ImageFont.truetype(p, s)

def draw_motif(d, slug, cx, cy, r):
    d.ellipse([cx-r, cy-r, cx+r, cy+r], outline=GOLD, width=5)
    d.ellipse([cx-r+22, cy-r+22, cx+r-22, cy+r-22], outline=(90, 76, 48), width=2)
    for i in range(24):
        a = i * math.pi / 12
        d.line([cx+math.cos(a)*(r-14), cy+math.sin(a)*(r-14), cx+math.cos(a)*r, cy+math.sin(a)*r], fill=GOLD_L, width=3)
    s = slug
    if "dna" in s or "neanderthal" in s:
        for x in range(-110, 111, 6):
            y1 = cy + int(95*math.sin(x/38)); y2 = cy - int(95*math.sin(x/38))
            d.ellipse([cx+x-5, y1-5, cx+x+5, y1+5], fill=GOLD)
            d.ellipse([cx+x-5, y2-5, cx+x+5, y2+5], fill=TEAL)
            if x % 30 == 0: d.line([cx+x, y1, cx+x, y2], fill=(120,110,80), width=2)
    elif "antikythera" in s or "mechanism" in s:
        for (gx, gy, gr) in [(cx-55, cy-40, 78), (cx+72, cy+55, 58), (cx+80, cy-78, 40)]:
            for i in range(12):
                a = i*math.pi/6
                d.line([gx+math.cos(a)*(gr-16), gy+math.sin(a)*(gr-16), gx+math.cos(a)*gr, gy+math.sin(a)*gr], fill=GOLD, width=7)
            d.ellipse([gx-gr+14, gy-gr+14, gx+gr-14, gy+gr-14], outline=GOLD_L, width=4)
            d.ellipse([gx-10, gy-10, gx+10, gy+10], fill=GOLD)
    elif "castle" in s:
        for (x, h) in [(cx-120, 170), (cx-35, 230), (cx+55, 170)]:
            d.rectangle([x, cy+110-h, x+70, cy+110], outline=GOLD, width=5)
            for t in range(3): d.rectangle([x+t*24, cy+82-h, x+t*24+14, cy+110-h], fill=GOLD)
        d.arc([cx-28, cy+20, cx+28, cy+112], 180, 360, fill=GOLD_L, width=5)
        d.line([cx-28, cy+66, cx-28, cy+110], fill=GOLD_L, width=5); d.line([cx+28, cy+66, cx+28, cy+110], fill=GOLD_L, width=5)
    elif "colosseum" in s or "gladiator" in s:
        for row in range(3):
            y = cy - 95 + row*72
            for i in range(5):
                x = cx - 130 + i*56
                d.arc([x, y, x+42, y+58], 180, 360, fill=GOLD, width=5)
                d.line([x, y+29, x, y+58], fill=GOLD, width=5); d.line([x+42, y+29, x+42, y+58], fill=GOLD, width=5)
    elif "silk-road" in s:
        pts = [(cx-140, cy+80), (cx-70, cy-30), (cx, cy+45), (cx+70, cy-70), (cx+140, cy+10)]
        d.line(pts, fill=GOLD, width=5)
        for (x, y) in pts:
            d.ellipse([x-11, y-11, x+11, y+11], fill=INK, outline=GOLD_L, width=4)
            d.ellipse([x-3, y-3, x+3, y+3], fill=GOLD)
    elif s.startswith("ai-") and "akkadian" not in s or "satellite" in s or "corona" in s:
        for i in range(-3, 4):
            d.line([cx+i*42, cy-130, cx+i*42, cy+130], fill=(70,80,70), width=2)
            d.line([cx-140, cy+i*42, cx+140, cy+i*42], fill=(70,80,70), width=2)
        d.rectangle([cx-88, cy-58, cx+20, cy+30], outline=GOLD, width=5)
        d.rectangle([cx+35, cy+42, cx+118, cy+105], outline=TEAL, width=5)
        d.ellipse([cx-18, cy-118, cx+18, cy-82], outline=GOLD_L, width=4)
    elif "aztec" in s or "tenochtitlan" in s:
        for i in range(5):
            w = 260 - i*44; y = cy + 105 - i*38
            d.rectangle([cx-w//2, y-34, cx+w//2, y], outline=GOLD, width=4)
        d.rectangle([cx-32, cy-150, cx+32, cy-88], outline=GOLD_L, width=4)
        d.line([cx, cy+105, cx, cy-88], fill=GOLD_L, width=3)
    elif "cleopatra" in s:
        d.polygon([(cx-120, cy+105), (cx, cy-115), (cx+120, cy+105)], outline=GOLD, width=5)
        d.line([cx, cy-115, cx, cy+105], fill=(120,100,60), width=3)
        d.ellipse([cx-34, cy-152, cx+34, cy-84], outline=GOLD_L, width=4)
    elif "black-death" in s or "plague" in s:
        for i in range(7):
            x = cx - 135 + i*45; h = 60 + (i % 3)*38
            d.line([x, cy+110, x, cy+110-h], fill=GOLD, width=5)
            d.ellipse([x-7, cy+103-h, x+7, cy+117-h], fill=RUST)
        d.line([cx-150, cy+110, cx+150, cy+110], fill=GOLD_L, width=4)
    elif "stonehenge" in s:
        for x in (cx-130, cx-45, cx+40):
            d.rectangle([x, cy-40, x+34, cy+115], outline=GOLD, width=5)
        d.rectangle([cx-145, cy-78, cx+90, cy-42], outline=GOLD_L, width=5)
        for x in (cx+105,):
            d.rectangle([x, cy-110, x+34, cy+115], outline=GOLD, width=5)
        d.line([cx-160, cy+118, cx+160, cy+118], fill=GOLD_L, width=4)
        d.ellipse([cx-28, cy-150, cx+28, cy-94], outline=GOLD_L, width=4)
    elif "mali" in s or "mansa" in s:
        for i,w in enumerate((240,190,140)):
            y=cy+110-i*55
            d.polygon([(cx-w//2,y),(cx+w//2,y),(cx+w//2-28,y-48),(cx-w//2+28,y-48)], outline=GOLD, width=5)
        for x in range(-90,91,45):
            d.line([cx+x,cy+110,cx+x,cy+72], fill=GOLD_L, width=4)
        d.ellipse([cx-24,cy-135,cx+24,cy-87], fill=GOLD)
    elif "lascaux" in s or "cave" in s:
        d.arc([cx-150,cy-110,cx+150,cy+150],180,360,fill=GOLD,width=6)
        d.line([cx-150,cy+20,cx-150,cy+115],fill=GOLD,width=6); d.line([cx+150,cy+20,cx+150,cy+115],fill=GOLD,width=6)
        d.ellipse([cx-85,cy-15,cx+45,cy+55],outline=RUST,width=6)
        d.polygon([(cx+40,cy-5),(cx+105,cy-38),(cx+88,cy+28)],outline=RUST,width=5)
        for x in (cx-60,cx+5):
            d.line([x,cy+52,x-8,cy+100],fill=RUST,width=6)
        d.arc([cx+70,cy-70,cx+135,cy-5],200,340,fill=GOLD_L,width=5)
    elif "terracotta" in s:
        for row in range(2):
            for i in range(4):
                x=cx-120+i*64; y=cy-70+row*105
                d.ellipse([x,y,x+34,y+34],outline=GOLD,width=4)
                d.rectangle([x-6,y+38,x+40,y+92],outline=GOLD,width=4)
    elif "akkadian" in s or "cuneiform" in s:
        d.rounded_rectangle([cx-120,cy-115,cx+120,cy+115],radius=24,outline=GOLD,width=5)
        for r in range(5):
            y=cy-78+r*40
            for i in range(6):
                x=cx-92+i*32
                d.polygon([(x,y),(x+20,y+7),(x,y+14)],fill=GOLD_L if (r+i)%2 else TEAL)
    elif "gutenberg" in s or "printing" in s:
        d.rectangle([cx-130,cy-95,cx+130,cy+95],outline=GOLD,width=5)
        d.line([cx,cy-95,cx,cy+95],fill=GOLD,width=4)
        for r in range(6):
            y=cy-62+r*24
            d.line([cx-105,y,cx-22,y],fill=GOLD_L,width=4)
            d.line([cx+22,y,cx+105,y],fill=GOLD_L,width=4)
        d.rectangle([cx-150,cy-128,cx+150,cy-105],fill=GOLD)
    elif "leonardo" in s or "notebook" in s:
        d.ellipse([cx-105,cy-105,cx+105,cy+105],outline=GOLD,width=4)
        d.polygon([(cx,cy-135),(cx+125,cy+95),(cx-125,cy+95)],outline=GOLD_L,width=4)
        d.ellipse([cx-30,cy-55,cx+30,cy+5],outline=TEAL,width=5)
        d.line([cx-70,cy+60,cx+70,cy+60],fill=GOLD,width=4)
    elif "great-wall" in s:
        pts=[(cx-160,cy+70),(cx-95,cy+10),(cx-30,cy+45),(cx+35,cy-25),(cx+100,cy+5),(cx+160,cy-55)]
        d.line(pts,fill=GOLD,width=9)
        for x,y in pts[1:-1]:
            d.rectangle([x-20,y-58,x+20,y+8],outline=GOLD_L,width=5)
            for t in range(3): d.rectangle([x-20+t*15,y-74,x-9+t*15,y-58],fill=GOLD)
    elif "moai" in s or "easter" in s:
        for x,h in [(cx-105,190),(cx-5,230),(cx+95,165)]:
            d.rounded_rectangle([x-32,cy+115-h,x+32,cy+115],radius=26,outline=GOLD,width=5)
            d.line([x-18,cy+115-h+52,x+18,cy+115-h+52],fill=GOLD_L,width=5)
            d.line([x,cy+115-h+58,x,cy+115-h+105],fill=GOLD_L,width=5)
    elif "constantinople" in s:
        d.rectangle([cx-150,cy-20,cx+150,cy+115],outline=GOLD,width=5)
        for x in (cx-150,cx-55,cx+40):
            d.rectangle([x,cy-95,x+55,cy+115],outline=GOLD,width=5)
            for t in range(3): d.rectangle([x+t*19,cy-118,x+t*19+11,cy-95],fill=GOLD)
        d.arc([cx-30,cy+35,cx+30,cy+115],180,360,fill=GOLD_L,width=5)
        d.ellipse([cx+82,cy-140,cx+128,cy-94],outline=TEAL,width=4)
    else:  # columns / Alexander default H-column motif
        for x in (cx-95, cx+55):
            d.rectangle([x, cy-105, x+40, cy+105], outline=GOLD, width=5)
            d.line([x-12, cy-118, x+52, cy-118], fill=GOLD_L, width=7)
            d.line([x-12, cy+118, x+52, cy+118], fill=GOLD_L, width=7)
        d.line([cx-75, cy, cx+75, cy], fill=GOLD, width=9)

def make(a):
    img = Image.new("RGB", (1200, 630), INK)
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(630):
        t = i/630
        d.line([(0, i), (1200, i)], fill=(int(11+14*t), int(14+12*t), int(19+10*t)))
    d.ellipse([760, -260, 1420, 400], fill=(198, 161, 91, 26))
    d.ellipse([-220, 380, 380, 900], fill=(62, 124, 116, 22))
    d.rectangle([0, 0, 1200, 10], fill=GOLD)
    draw_motif(d, a["slug"], 930, 315, 205)
    cat = a["category"].replace("-", " ").upper()
    d.text((64, 58), "HISTORY / AI DISCOVERY", font=font(SANSB, 25), fill=GOLD_L)
    d.text((64, 102), cat + "  |  " + a["era"].upper()[:44], font=font(SANS, 21), fill=(190, 200, 190))
    d.line([64, 148, 220, 148], fill=GOLD, width=4)
    title = a["title"]
    size = 58 if len(title) < 62 else 50 if len(title) < 82 else 44
    lines = textwrap.wrap(title, width=24 if size == 58 else 27 if size == 50 else 30)
    y = 182
    for ln in lines[:5]:
        d.text((64, y), ln, font=font(SERIF, size), fill=PARCH)
        y += size + 12
    d.text((64, 548), "Discover the Past. Understand the Present.", font=font(SANS, 23), fill=GOLD_L)
    out = os.path.join(ROOT, "public", a["thumbnail"]["src"].lstrip("/"))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    img.save(out, "PNG", optimize=True)
    print(out, img.size)

if __name__ == "__main__":
    for a in json.load(open(sys.argv[1])):
        if a.get("thumbnail"): make(a)
