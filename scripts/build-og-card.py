#!/usr/bin/env python3
"""Generate the Modern Industrial EPC Open Graph card (1200x630)."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/og.jpg"
PHOTO = ROOT / "public/images/enhanced/proyek-gardu-13kv-pendopo-enhanced.jpg"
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

for x in range(48, W, 48):
    d.line((x, 0, x, H), fill="#151946", width=1)
for y in range(48, H, 48):
    d.line((0, y, W, y), fill="#151946", width=1)

d.rectangle((0, 0, W, 8), fill=RED)

if PHOTO.exists():
    with Image.open(PHOTO) as p:
        crop = ImageOps.fit(p.convert("RGB"), (430, 440), Image.Resampling.LANCZOS)
    im.paste(crop, (710, 95))
    d.rectangle((708, 93, 1142, 537), outline="#3C4278", width=2)
    d.rectangle((710, 492, 1140, 535), fill=NAVY)
    d.text(
        (726, 505),
        "GARDU 13,8 kV • PANEL MV • EPC",
        font=ImageFont.truetype(BOLD, 14),
        fill="#FF9296",
    )

d.text((64, 72), "PT BERJAYA SUKSES MAKMUR", font=ImageFont.truetype(BOLD, 24), fill=PAPER)
d.text(
    (64, 108),
    "GENERAL CONTRACTOR & SUPPLIER • SEJAK 2014",
    font=ImageFont.truetype(FONT, 15),
    fill="#FF9296",
)
d.rectangle((64, 154, 152, 160), fill=RED)

d.text((64, 194), "Solusi Elektrikal,", font=ImageFont.truetype(BOLD, 46), fill=PAPER)
d.text((64, 254), "Mekanikal & Sipil", font=ImageFont.truetype(BOLD, 46), fill=PAPER)
d.text((64, 314), "Industri & Migas.", font=ImageFont.truetype(BOLD, 46), fill="#9FA9C9")

d.text(
    (64, 412),
    "ISO 9001 • ISO 14001 • ISO 45001 • e-CHSEMS Pertamina EP",
    font=ImageFont.truetype(BOLD, 16),
    fill=PAPER,
)
d.text(
    (64, 446),
    "Kantor Operasional: Palembang (Pusat) & Karawang (Cabang)",
    font=ImageFont.truetype(FONT, 17),
    fill=MUTED,
)
d.line((64, 548, 1140, 548), fill="#2E3468", width=2)
d.text(
    (64, 570),
    "COMPANY PROFILE RESMI EDISI 2026 • MEKANIKAL • ELEKTRIKAL • FABRIKASI • GENERAL SUPPLIER",
    font=ImageFont.truetype(FONT, 13),
    fill=MUTED,
)

im.save(OUT, "JPEG", quality=88, optimize=True, subsampling=0)
print(f"Generated {OUT.relative_to(ROOT)} ({OUT.stat().st_size:,} B)")
