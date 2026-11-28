#!/usr/bin/env python3
"""Generate the text-only Open Graph card. No project photo or third-party logo."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/og.jpg"
W, H = 1200, 630
NAVY = "#0D1040"
DEEP = "#080A2B"
RED = "#E01B22"
PAPER = "#FFFFFF"
MUTED = "#C7CCE0"
FONT = Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf")
BOLD = Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")

im = Image.new("RGB", (W, H), DEEP)
d = ImageDraw.Draw(im)
for x in range(50, W, 47):
    d.line((x, 0, x, H), fill="#191C43", width=1)
for y in range(42, H, 47):
    d.line((0, y, W, y), fill="#191C43", width=1)
d.rectangle((0, 0, W, 8), fill=RED)
d.rounded_rectangle((780, 90, 1145, 520), radius=9, fill=NAVY, outline="#464A78", width=2)
d.line((830, 200, 1070, 200), fill=MUTED, width=4)
d.line((830, 285, 1070, 285), fill=MUTED, width=4)
d.line((830, 370, 1070, 370), fill=MUTED, width=4)
for x, y in [(860, 200), (970, 285), (1040, 370)]:
    d.ellipse((x - 9, y - 9, x + 9, y + 9), fill=RED)
    d.line((x, y, x, y + 52), fill=MUTED, width=3)

d.text((66, 70), "PT BERJAYA SUKSES MAKMUR", font=ImageFont.truetype(BOLD, 24), fill=PAPER)
d.text((66, 115), "GENERAL CONTRACTOR & SUPPLIER", font=ImageFont.truetype(FONT, 17), fill=MUTED)
d.rectangle((66, 173, 158, 179), fill=RED)
d.text((66, 235), "Pekerjaan tercatat.", font=ImageFont.truetype(BOLD, 51), fill=PAPER)
d.text((66, 305), "Informasi yang jelas.", font=ImageFont.truetype(BOLD, 46), fill=PAPER)
d.text((66, 430), "RINGKASAN PUBLIK 2026", font=ImageFont.truetype(BOLD, 18), fill="#FF9296")
d.text((66, 463), "Palembang  /  Karawang", font=ImageFont.truetype(FONT, 20), fill=MUTED)
d.line((66, 548, 1135, 548), fill="#4A4F7A", width=2)
d.text((66, 570), "BERDASARKAN PROFIL BERSAMPUL 2026 · TANPA FOTO PROYEK", font=ImageFont.truetype(FONT, 13), fill=MUTED)
im.save(OUT, "JPEG", quality=87, optimize=True, subsampling=0)
print(f"Generated {OUT.relative_to(ROOT)} ({OUT.stat().st_size:,} B)")
