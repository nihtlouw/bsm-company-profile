#!/usr/bin/env python3
"""Regenerate the consent-safe 2026 public PDF and previews (no source photos).

Requires reportlab and pymupdf. Source presentation, scans, clients and logo are
intentionally NOT embedded. The 2025 URL is replaced with a one-page notice so
an old bookmark cannot expose withdrawn copy or phone numbers.
"""

from __future__ import annotations

from pathlib import Path
from xml.sax.saxutils import escape

import pymupdf
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OUT = PUBLIC / "company-profile-public-2026.pdf"
LEGACY = PUBLIC / "company-profile-public-safe-2025.pdf"
PREV = PUBLIC / "images/profile"
ORIGIN = "https://berjaya-company-profile.vercel.app"
W, H = A4
NAVY = colors.HexColor("#0D1040")
DEEP = colors.HexColor("#080A2B")
RED = colors.HexColor("#E01B22")
PAPER = colors.white
WARM = colors.HexColor("#FAF9F5")
INK = colors.HexColor("#101528")
MUTED = colors.HexColor("#4B546B")
LIGHT = colors.HexColor("#E2E5EE")
ON_NAVY = colors.HexColor("#EEF1FA")
ON_MUTED = colors.HexColor("#C7CCE0")

FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")
pdfmetrics.registerFont(TTFont("BSM", str(FONT_DIR / "DejaVuSans.ttf")))
pdfmetrics.registerFont(TTFont("BSM-Bold", str(FONT_DIR / "DejaVuSans-Bold.ttf")))


def paragraph(c: canvas.Canvas, text: str, x: float, top: float, width: float, size: int = 10, lead: int = 16, color=INK, bold=False) -> float:
    """Draw text at a top coordinate and return the new top (no invented clipping)."""
    st = ParagraphStyle(
        "copy", fontName="BSM-Bold" if bold else "BSM", fontSize=size,
        leading=lead, textColor=color, alignment=TA_LEFT, spaceAfter=0,
    )
    p = Paragraph(escape(text).replace("\n", "<br/>"), st)
    _, h = p.wrap(width, H)
    p.drawOn(c, x, top - h)
    return top - h


def label(c, text, x, y, color=RED):
    c.setFillColor(color)
    c.setFont("BSM-Bold", 8)
    c.drawString(x, y, text.upper())


def rule(c, y, x=44, width=W - 88):
    c.setStrokeColor(LIGHT)
    c.setLineWidth(0.8)
    c.line(x, y, x + width, y)


def background(c):
    c.setFillColor(WARM)
    c.rect(0, 0, W, H, stroke=0, fill=1)
    c.setStrokeColor(colors.HexColor("#EEF0EE"))
    c.setLineWidth(0.4)
    for x in range(44, int(W), 36):
        c.line(x, 62, x, H - 70)


def page_frame(c, number: int, section: str):
    background(c)
    c.setFillColor(NAVY)
    c.rect(0, H - 64, W, 64, stroke=0, fill=1)
    c.setFillColor(RED)
    c.rect(0, H - 68, W, 4, stroke=0, fill=1)
    label(c, "PT BERJAYA SUKSES MAKMUR", 44, H - 27, PAPER)
    c.setFillColor(ON_MUTED)
    c.setFont("BSM", 8)
    c.drawString(44, H - 46, "PROFIL PUBLIK 2026  /  " + section.upper())
    rule(c, 56)
    c.setFillColor(MUTED)
    c.setFont("BSM", 7.5)
    c.drawString(44, 40, "Ringkasan dari presentasi bersampul 2026 · bukan dokumen hukum")
    c.drawRightString(W - 44, 40, f"{number} / 5")


def heading(c, eyebrow: str, title: str, top: float) -> float:
    label(c, eyebrow, 44, top)
    return paragraph(c, title, 44, top - 14, W - 88, size=21, lead=27, bold=True) - 10


def card(c, x, top, width, title, body, note="", accent=RED):
    title_height = 33
    body_style = ParagraphStyle("card", fontName="BSM", fontSize=9, leading=14)
    body_obj = Paragraph(escape(body), body_style)
    _, body_h = body_obj.wrap(width - 34, H)
    note_obj = Paragraph(escape(note), ParagraphStyle("note", fontName="BSM", fontSize=8, leading=12)) if note else None
    note_h = note_obj.wrap(width - 34, H)[1] if note_obj else 0
    height = 22 + title_height + body_h + (note_h + 16 if note_h else 0) + 14
    c.setFillColor(PAPER)
    c.setStrokeColor(LIGHT)
    c.roundRect(x, top - height, width, height, 5, stroke=1, fill=1)
    c.setFillColor(accent)
    c.rect(x, top - height, 4, height, stroke=0, fill=1)
    paragraph(c, title, x + 16, top - 16, width - 32, size=11, lead=16, bold=True)
    body_obj.style.textColor = INK
    body_obj.drawOn(c, x + 16, top - 22 - title_height - body_h)
    if note_obj:
        note_obj.style.textColor = MUTED
        note_obj.drawOn(c, x + 16, top - 22 - title_height - body_h - 14 - note_h)
    return top - height


def cover(c):
    c.setFillColor(DEEP)
    c.rect(0, 0, W, H, stroke=0, fill=1)
    # Vector-only technical field: no unpermissioned project image or logo.
    c.setStrokeColor(colors.HexColor("#262955"))
    c.setLineWidth(0.6)
    for x in range(44, int(W), 39):
        c.line(x, 0, x, H)
    for y in range(45, int(H), 39):
        c.line(0, y, W, y)
    c.setFillColor(RED)
    c.rect(0, H - 6, W, 6, stroke=0, fill=1)
    label(c, "PT BERJAYA SUKSES MAKMUR", 48, H - 75, PAPER)
    label(c, "GENERAL CONTRACTOR & SUPPLIER", 48, H - 95, ON_MUTED)
    c.setStrokeColor(RED)
    c.setLineWidth(2)
    c.line(48, H - 122, 130, H - 122)
    paragraph(c, "Pekerjaan tercatat.\nInformasi yang jelas.", 48, H - 162, W - 96, size=33, lead=41, color=PAPER, bold=True)
    paragraph(c, "Profil publik BSM · ringkasan baru berdasarkan presentasi bersampul 2026", 48, H - 295, W - 130, size=12, lead=19, color=ON_MUTED)

    # Geometric diagram deliberately cannot be mistaken for a documentary image.
    bx, by, bw, bh = 48, 170, W - 96, 270
    c.setFillColor(NAVY)
    c.setStrokeColor(colors.HexColor("#4A4F7A"))
    c.roundRect(bx, by, bw, bh, 5, stroke=1, fill=1)
    label(c, "LINGKUP DALAM PROFIL", bx + 20, by + bh - 30, ON_MUTED)
    for i, (top_label, bottom_label) in enumerate([
        ("01", "Elektrikal"), ("02", "Panel & jaringan"), ("03", "Perpipaan"), ("04", "Pengadaan"),
    ]):
        left = bx + 20 + i * (bw - 40) / 4
        col_w = (bw - 40) / 4
        c.setStrokeColor(colors.HexColor("#4A4F7A"))
        c.line(left, by + 59, left + col_w - 10, by + 59)
        c.setFillColor(RED)
        c.setFont("BSM-Bold", 18)
        c.drawString(left, by + 80, top_label)
        paragraph(c, bottom_label, left, by + 47, col_w - 11, size=8, lead=11, color=PAPER, bold=True)
        c.setStrokeColor(colors.HexColor("#747BA9"))
        c.setLineWidth(1.2)
        c.line(left, by + 127, left + col_w - 32, by + 127)
        c.line(left + col_w - 32, by + 127, left + col_w - 32, by + 155)
        c.setFillColor(RED)
        c.circle(left + col_w - 32, by + 155, 4, stroke=0, fill=1)
    paragraph(c, "Keterangan: diagram lingkup, bukan foto proyek.", bx + 20, by + 23, bw - 40, size=8, lead=11, color=ON_MUTED)
    c.setFillColor(ON_MUTED)
    c.setFont("BSM", 9)
    c.drawString(48, 98, "Palembang  /  Karawang")
    c.drawString(48, 76, "Edisi 2026  ·  Dokumen ringkasan publik")
    c.setFillColor(RED)
    c.rect(W - 83, 68, 35, 35, stroke=0, fill=1)
    c.showPage()


def company_page(c):
    page_frame(c, 2, "perusahaan")
    y = heading(c, "01 / Tentang perusahaan", "Identitas yang tercantum", H - 103)
    y = paragraph(c, "PT Berjaya Sukses Makmur adalah general contractor & supplier. Presentasi bersampul 2026 menyatakan fokus saat ini pada elektrikal dan sipil, serta mencantumkan bidang mekanikal dan pengadaan.", 44, y, W - 95, 10, 17) - 24
    y = card(c, 44, y, W - 88, "15 September 2014", "Tanggal akta pendirian tertulis pada slide 7. Tahun akta tidak sama dengan klaim jumlah tahun operasi yang diverifikasi.", "Rujukan: slide 7") - 16
    y = card(c, 44, y, W - 88, "Dua alamat kantor", "Kantor pusat tertulis di Palembang dan kantor cabang di Karawang. Alamat lengkap ada pada halaman kontak.", "Rujukan: slide 5 dan 45") - 24
    label(c, "NILAI YANG TERTULIS  /  SLIDE 6", 44, y)
    y = paragraph(c, "Amanah  ·  Kompeten  ·  Harmonis\nLoyal  ·  Adaptif  ·  Kolaboratif", 44, y - 15, W - 88, 11, 20, bold=True) - 17
    y = paragraph(c, "Presentasi memuat dua redaksi visi dan misi. Tidak ada satu versi yang ditetapkan sebagai final pada ringkasan ini.", 44, y, W - 88, 9, 15, MUTED)
    assert y > 73, f"company page overflows: {y}"
    c.showPage()


def scope_page(c):
    page_frame(c, 3, "lingkup")
    y = heading(c, "02 / Lingkup pekerjaan", "Pekerjaan & pengadaan", H - 103)
    y = paragraph(c, "Jenis pekerjaan di bawah berasal dari judul, caption, dan tabel pengalaman dalam presentasi. Daftar pengalaman mencampur jasa dengan pengadaan; tidak dihitung sebagai jumlah proyek konstruksi unik.", 44, y, W - 95, 9, 15) - 22
    cards = [
        ("Elektrikal & distribusi", "Instalasi listrik rumah sakit, jaringan perumahan, serta jaringan 6 kV, 13,8 kV dan 20 kV SKTM/SUTM disebut dalam materi.", "Slide 5, 20–25, 28–30"),
        ("Panel & transformator", "Dokumentasi menampilkan panel LV/MV, cubicle, transformator, dan pengujian peralatan tertentu. Detail kontrak perlu dikonfirmasi.", "Slide 23–25, 29, 38–41"),
        ("Mekanikal & perpipaan", "Dokumentasi menyebut pipa air injeksi, jaringan hydrant, serta pipa kompresor. Ketersediaan layanan aktif perlu ditanyakan.", "Slide 26, 31–32, 42–44"),
        ("General supplier & trading", "Tabel pengalaman memuat pengadaan suku cadang, valve, instrumentasi, serta material kabel. Pengadaan dibedakan dari jasa konstruksi.", "Slide 17–18"),
    ]
    for title, body, note in cards:
        y = card(c, 44, y, W - 88, title, body, note) - 12
    assert y > 69, f"scope page overflows: {y}"
    c.showPage()


def work_page(c):
    page_frame(c, 4, "pekerjaan")
    y = heading(c, "03 / Rujukan dokumentasi", "Kategori, bukan studi kasus", H - 103)
    y = paragraph(c, "Materi memuat foto pekerjaan, tetapi izin publikasi foto, identitas lokasi, dan kecocokan dengan setiap entri tabel belum diperiksa. Karena itu halaman ini memakai teks dan nomor slide saja.", 44, y, W - 95, 9, 15) - 22
    rows = [
        ("Fasilitas kesehatan", "Instalasi elektrikal dalam lingkungan rumah sakit.", "Slide 20–21"),
        ("Jaringan tegangan menengah", "Jaringan SKTM/SUTM dan peralatan distribusi terkait.", "Slide 5, 23–25, 28–30"),
        ("Perumahan", "Pekerjaan jaringan listrik di lingkungan perumahan.", "Slide 22"),
        ("Panel & transformator", "Dokumentasi panel serta pemasangan transformator.", "Slide 23–25, 29"),
    ]
    for idx, (title, body, ref) in enumerate(rows, 1):
        c.setFillColor(PAPER)
        c.setStrokeColor(LIGHT)
        c.roundRect(44, y - 94, W - 88, 94, 5, fill=1, stroke=1)
        label(c, f"{idx:02d}  /  {ref}", 61, y - 21)
        paragraph(c, title, 61, y - 32, W - 125, size=11, lead=15, bold=True)
        paragraph(c, body, 61, y - 55, W - 125, size=9, lead=14, color=MUTED)
        y -= 107
    y = paragraph(c, "Tidak ada klaim pemilik fasilitas, lokasi pasti, nilai kontrak, kapasitas, hasil pengujian, ataupun testimoni dalam ringkasan publik ini.", 44, y - 7, W - 88, 9, 15, MUTED)
    assert y > 72, f"work page overflows: {y}"
    c.showPage()


def contact_page(c):
    page_frame(c, 5, "kontak & batas verifikasi")
    y = heading(c, "04 / Hubungi perusahaan", "Mulai dari kebutuhan Anda", H - 103)
    y = card(c, 44, y, W - 88, "Palembang · kantor pusat", "Komp. Kedamaian Permai II-1 / Jl. Anggrek Blok II No. 1, RT 010 RW 002, Kel. Bukitsangkal, Kec. Kalidoni, Kota Palembang, Sumatera Selatan 30114.", "Telepon yang tercantum dalam profil: 0821-8396-5979 · slide 5, 7, 45") - 14
    y = card(c, 44, y, W - 88, "Karawang · kantor cabang", "Sentraland Residence II No. 09, Perumnas Bumi Telukjambe, Telukjambe Timur, Karawang, Jawa Barat 41360.", "Nomor cabang tidak dicantumkan: slide 5 dan 45 bertentangan.") - 14
    y = card(c, 44, y, W - 88, "WhatsApp · dikonfirmasi pengguna", "+62 812-1265-9303 (tautan wa.me/6281212659303). Nomor ini berbeda dari telepon kantor pusat dan bukan nomor cabang.", "Ajukan kebutuhan, lokasi, dan target jadwal; biaya dan waktu peninjauan disepakati terlebih dahulu.") - 19
    label(c, "PENTING SEBELUM TENDER", 44, y)
    y = paragraph(c, "NIB 0220104260475 tercantum dalam presentasi (slide 7). Status izin, KBLI, dan masa berlaku sertifikat memerlukan pemeriksaan pada dokumen asli. Email aktif, nomor cabang, hak foto, dan penggunaan logo pihak ketiga belum dikonfirmasi.", 44, y - 15, W - 88, 9, 15)
    assert y > 74, f"contact page overflows: {y}"
    c.showPage()


def build_pdf():
    c = canvas.Canvas(str(OUT), pagesize=A4, pageCompression=1)
    c.setTitle("Ringkasan publik 2026 — PT Berjaya Sukses Makmur")
    c.setAuthor("PT Berjaya Sukses Makmur")
    c.setSubject("Ringkasan dari presentasi bersampul 2026; tanpa foto proyek dan scan legal")
    cover(c)
    company_page(c)
    scope_page(c)
    work_page(c)
    contact_page(c)
    c.save()
    doc = pymupdf.open(OUT)
    assert len(doc) == 5
    PREV.mkdir(parents=True, exist_ok=True)
    for i, page in enumerate(doc, 1):
        pix = page.get_pixmap(matrix=pymupdf.Matrix(1.12, 1.12), alpha=False)
        pix.pil_save(PREV / f"p{i}.jpg", format="JPEG", quality=82, optimize=True)
    print(f"Generated {OUT.relative_to(ROOT)} ({OUT.stat().st_size:,} B) and {len(doc)} previews")


def build_withdrawal_notice():
    c = canvas.Canvas(str(LEGACY), pagesize=A4)
    c.setTitle("Edisi 2025 ditarik — gunakan ringkasan publik 2026")
    background(c)
    c.setFillColor(NAVY)
    c.rect(0, H - 68, W, 68, fill=1, stroke=0)
    label(c, "PT BERJAYA SUKSES MAKMUR", 44, H - 36, PAPER)
    label(c, "PEMBERITAHUAN  /  TAUTAN LAMA", 44, H - 113)
    paragraph(c, "Brosur turunan 2025 telah ditarik.", 44, H - 142, W - 90, 21, 29, bold=True)
    y = paragraph(c, "Tautan ini dahulu mengarah ke dokumen yang memuat kontak dan klaim lama. Halaman tersebut tidak lagi menjadi rujukan. Gunakan ringkasan publik 2026 yang disusun ulang dari presentasi terbaru.", 44, H - 215, W - 88, 11, 18)
    link_y = y - 55
    c.setFillColor(NAVY)
    c.roundRect(44, link_y - 21, W - 88, 49, 6, fill=1, stroke=0)
    paragraph(c, "Buka ringkasan publik 2026", 59, link_y + 8, W - 118, 11, 15, PAPER, True)
    c.linkURL(f"{ORIGIN}/company-profile-public-2026.pdf", (44, link_y - 21, W - 44, link_y + 28), relative=0)
    paragraph(c, "Jika tautan tidak dapat dibuka, kunjungi /profil-perusahaan di situs yang sama.", 44, link_y - 44, W - 88, 9, 15, MUTED)
    c.save()
    print(f"Replaced old PDF URL with a withdrawal notice ({LEGACY.stat().st_size:,} B)")


if __name__ == "__main__":
    build_pdf()
    build_withdrawal_notice()
