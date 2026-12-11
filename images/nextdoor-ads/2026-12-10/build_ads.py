#!/usr/bin/env python3
"""Nextdoor batch 2026-12-10: drafts 6, 7, 8. 1080x1080, house style."""
from PIL import Image, ImageDraw, ImageFont
import json, os
SRC = os.path.expanduser("~/workspace/kinney-cleaning-site/images")
OUT = os.path.expanduser("~/workspace/kinney-cleaning-site/images/nextdoor-ads/2026-12-10")
os.makedirs(OUT, exist_ok=True)
NAVY = (13, 34, 64); CYAN = (47, 185, 236); SUBGRAY = (169, 183, 198); WHITE = (255, 255, 255)
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
ADS = [
    ("nextdoor-window.jpg", "Window Cleaning", "Both Sides Plus Screens",
     "deck-after.jpg",
     "Clean windows change how your whole home feels, inside and out. We do both sides plus screens, for homes around Mobile and the Eastern Shore. Free quotes: kinneycleaningservices.com",
     "Friday 2026-12-11"),
    ("nextdoor-tile-grout.jpg", "Tile and Grout", "Years of Buildup Lifted Out",
     "tile-kitchen-action.jpg",
     "Grout that stays dirty no matter what you scrub with? Our tile and grout cleaning pulls out years of buildup. Big difference in kitchens and bathrooms. We work all over Mobile County. Message us for a free quote.",
     "Monday 2026-12-14"),
    ("nextdoor-shop-supplies.jpg", "Shop Our Supplies", "What We Use and Recommend",
     "pw-action-commercial.jpg",
     "We put together a page with the cleaning supplies we actually use and recommend. Handy if you like to DIY between pro cleanings: kinneycleaningservices.com/shop.html",
     "Wednesday 2026-12-16"),
]
def cover_crop(img, w, h):
    sw, sh = img.size; scale = max(w / sw, h / sh)
    img = img.resize((int(sw * scale) + 1, int(sh * scale) + 1), Image.LANCZOS)
    x = (img.width - w) // 2; y = (img.height - h) // 2
    return img.crop((x, y, x + w, y + h))
def fit_font(path, text, start, max_w):
    size = start
    while size > 20:
        f = ImageFont.truetype(path, size); bb = f.getbbox(text)
        if bb[2] - bb[0] <= max_w: return f
        size -= 4
    return ImageFont.truetype(path, 20)
def build(outfile, headline, subline, photo):
    img = Image.open(os.path.join(SRC, photo)).convert("RGB")
    canvas = Image.new("RGB", (1080, 1080), NAVY)
    top = cover_crop(img, 1080, 700)
    fade_h = 90; strip = top.crop((0, 700 - fade_h, 1080, 700))
    mask = Image.new("L", (1080, fade_h)); mpix = mask.load()
    for yy in range(fade_h):
        a = int(255 * (yy / fade_h))
        for xx in range(1080): mpix[xx, yy] = a
    strip = Image.composite(Image.new("RGB", (1080, fade_h), NAVY), strip, mask)
    top.paste(strip, (0, 700 - fade_h)); canvas.paste(top, (0, 0))
    d = ImageDraw.Draw(canvas); d.rectangle([58, 745, 66, 1000], fill=CYAN)
    hf = fit_font(BOLD, headline, 92, 900); d.text((110, 745), headline, font=hf, fill=WHITE)
    hb = hf.getbbox(headline); sub_y = 745 + (hb[3] - hb[1]) + 28
    sf = ImageFont.truetype(REG, 46); d.text((110, sub_y), subline, font=sf, fill=SUBGRAY)
    sb = sf.getbbox(subline); phone_y = sub_y + (sb[3] - sb[1]) + 30
    d.text((110, phone_y), "(251) 767-0754", font=ImageFont.truetype(BOLD, 58), fill=CYAN)
    canvas.save(os.path.join(OUT, outfile), "JPEG", quality=90); print("built", outfile)
captions = []
for outfile, headline, subline, photo, caption, day in ADS:
    assert "-" not in caption and "\u2013" not in caption and "\u2014" not in caption, caption
    assert "-" not in headline
    build(outfile, headline, subline, photo)
    captions.append({"file": outfile, "headline": headline, "caption": caption, "planned day": day})
with open(os.path.join(OUT, "captions.json"), "w") as f:
    json.dump(captions, f, indent=2)
print("captions.json written", len(captions))
