#!/usr/bin/env python3
"""Generate the complete 10-page Executive Company Profile PDF (2026 Edition)
aligned 1:1 with the 10-chapter DAFTAR ISI of PT Berjaya Sukses Makmur.

Also renders 5 preview thumbnails (p1.jpg..p5.jpg) for /profil-perusahaan and
keeps the legacy 2025 URL notice intact.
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
ENH = PUBLIC / "images/enhanced"
LOGO = PUBLIC / "logo-bsm.png"
ORIGIN = "https://berjaya-company-profile.vercel.app"

W, H = A4
NAVY = colors.HexColor("#0F2447")
DEEP = colors.HexColor("#09172E")
RED = colors.HexColor("#C81E24")
ACCENT = colors.HexColor("#FF8589")
PAPER = colors.white
WARM = colors.HexColor("#F8F6F1")
PAGE_BG = colors.HexColor("#F4F6F9")
INK = colors.HexColor("#0F172A")
INK_SOFT = colors.HexColor("#334155")
MUTED = colors.HexColor("#64748B")
LINE = colors.HexColor("#DDE3EC")
ON_MUTED = colors.HexColor("#CBD5E1")

FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")
pdfmetrics.registerFont(TTFont("BSM", str(FONT_DIR / "DejaVuSans.ttf")))
pdfmetrics.registerFont(TTFont("BSM-Bold", str(FONT_DIR / "DejaVuSans-Bold.ttf")))

TOTAL_PAGES = 10


def paragraph(
    c: canvas.Canvas,
    text: str,
    x: float,
    top: float,
    width: float,
    size: float = 9.5,
    lead: float = 14.5,
    color=INK,
    bold: bool = False,
) -> float:
    st = ParagraphStyle(
        "copy",
        fontName="BSM-Bold" if bold else "BSM",
        fontSize=size,
        leading=lead,
        textColor=color,
        alignment=TA_LEFT,
        spaceAfter=0,
    )
    p = Paragraph(escape(text).replace("\n", "<br/>"), st)
    _, h = p.wrap(width, H)
    p.drawOn(c, x, top - h)
    return top - h


def label(c: canvas.Canvas, text: str, x: float, y: float, color=RED, size: float = 7.5):
    c.setFillColor(color)
    c.setFont("BSM-Bold", size)
    c.drawString(x, y, text.upper())


def rule(c: canvas.Canvas, y: float, x: float = 42, width: float = W - 84, color=LINE):
    c.setStrokeColor(color)
    c.setLineWidth(0.8)
    c.line(x, y, x + width, y)


def background(c: canvas.Canvas):
    c.setFillColor(WARM)
    c.rect(0, 0, W, H, stroke=0, fill=1)


def page_frame(c: canvas.Canvas, number: int, chapter_label: str):
    background(c)
    c.setFillColor(NAVY)
    c.rect(0, H - 58, W, 58, stroke=0, fill=1)
    c.setFillColor(RED)
    c.rect(0, H - 61, W, 3, stroke=0, fill=1)
    label(c, "PT BERJAYA SUKSES MAKMUR", 42, H - 24, PAPER, 8)
    c.setFillColor(ON_MUTED)
    c.setFont("BSM", 7.5)
    c.drawString(42, H - 40, f"COMPANY PROFILE EDISI 2026  •  {chapter_label.upper()}")
    c.drawRightString(W - 42, H - 32, "General Contractor & Supplier")

    rule(c, 50)
    c.setFillColor(MUTED)
    c.setFont("BSM", 7.2)
    c.drawString(
        42,
        34,
        "PT Berjaya Sukses Makmur  •  Palembang & Karawang  •  berjaya-company-profile.vercel.app",
    )
    c.setFont("BSM-Bold", 7.5)
    c.drawRightString(W - 42, 34, f"Halaman {number:02d} / {TOTAL_PAGES:02d}")


def heading(c: canvas.Canvas, eyebrow: str, title: str, top: float) -> float:
    c.setFillColor(RED)
    c.rect(42, top + 1, 18, 2.5, stroke=0, fill=1)
    label(c, eyebrow, 66, top, RED, 7.8)
    return paragraph(c, title, 42, top - 12, W - 84, size=18.5, lead=24, color=NAVY, bold=True) - 8


def box_card(
    c: canvas.Canvas,
    x: float,
    top: float,
    width: float,
    title: str,
    body: str,
    meta: str = "",
    accent=RED,
) -> float:
    t_style = ParagraphStyle("ct", fontName="BSM-Bold", fontSize=10, leading=13.5, textColor=NAVY)
    b_style = ParagraphStyle("cb", fontName="BSM", fontSize=8.6, leading=13, textColor=INK_SOFT)
    m_style = ParagraphStyle("cm", fontName="BSM-Bold", fontSize=7.5, leading=11, textColor=RED)
    t_obj = Paragraph(escape(title), t_style)
    b_obj = Paragraph(escape(body).replace("\n", "<br/>"), b_style)
    _, th = t_obj.wrap(width - 28, H)
    _, bh = b_obj.wrap(width - 28, H)
    m_obj = Paragraph(escape(meta), m_style) if meta else None
    mh = m_obj.wrap(width - 28, H)[1] if m_obj else 0
    total_h = 12 + (mh + 4 if m_obj else 0) + th + 5 + bh + 12

    c.setFillColor(PAPER)
    c.setStrokeColor(LINE)
    c.rect(x, top - total_h, width, total_h, stroke=1, fill=1)
    c.setFillColor(accent)
    c.rect(x, top - total_h, 3.5, total_h, stroke=0, fill=1)

    cur = top - 11
    if m_obj:
        m_obj.drawOn(c, x + 14, cur - mh)
        cur -= mh + 4
    t_obj.drawOn(c, x + 14, cur - th)
    cur -= th + 5
    b_obj.drawOn(c, x + 14, cur - bh)
    return top - total_h


def page_01_cover(c: canvas.Canvas):
    c.setFillColor(DEEP)
    c.rect(0, 0, W, H, stroke=0, fill=1)
    c.setStrokeColor(colors.HexColor("#172C52"))
    c.setLineWidth(0.5)
    for x in range(42, int(W), 36):
        c.line(x, 0, x, H)
    for y in range(42, int(H), 36):
        c.line(0, y, W, y)

    c.setFillColor(RED)
    c.rect(0, H - 7, W, 7, stroke=0, fill=1)

    if LOGO.exists():
        c.setFillColor(PAPER)
        c.rect(42, H - 96, 46, 46, stroke=0, fill=1)
        c.drawImage(str(LOGO), 46, H - 92, width=38, height=38, preserveAspectRatio=True, mask="auto")

    label(c, "PT BERJAYA SUKSES MAKMUR", 98, H - 66, PAPER, 10)
    label(c, "GENERAL CONTRACTOR & SUPPLIER  •  SEJAK 2014", 98, H - 82, ON_MUTED, 7.8)

    label(c, "COMPANY PROFILE RESMI  •  EDISI 2026", 42, H - 138, ACCENT, 8.5)
    y = paragraph(
        c,
        "Solusi Elektrikal, Mekanikal,\nSipil, Fabrikasi & Pengadaan\nIndustri dan Migas.",
        42,
        H - 154,
        W - 84,
        size=28,
        lead=35,
        color=PAPER,
        bold=True,
    )
    y = paragraph(
        c,
        "Mekanikal • Elektrikal 6–20 kV & SLO • Gardu Panel & Transformator • Perpipaan Migas & Hydrant • Fabrikasi Logam & Karoseri • General Supplier",
        42,
        y - 12,
        W - 84,
        size=10,
        lead=15.5,
        color=ON_MUTED,
    )

    hero_img = ENH / "proyek-gardu-13kv-pendopo-enhanced.jpg"
    if hero_img.exists():
        img_y = y - 196
        c.setStrokeColor(colors.HexColor("#2E4A7D"))
        c.setLineWidth(1)
        c.drawImage(str(hero_img), 42, img_y, width=W - 84, height=180, preserveAspectRatio=False)
        c.rect(42, img_y, W - 84, 180, stroke=1, fill=0)
        c.setFillColor(NAVY)
        c.rect(42, img_y, W - 84, 24, stroke=0, fill=1)
        label(
            c,
            "Dokumentasi Proyek: Upgrading Gardu Listrik 13,8 kV — PT Pertamina EP Pendopo Field",
            52,
            img_y + 8,
            PAPER,
            7.2,
        )
        y = img_y - 18

    # Credential strip
    bx, bw, bh = 42, W - 84, 92
    by = y - bh
    c.setFillColor(NAVY)
    c.setStrokeColor(colors.HexColor("#2E4A7D"))
    c.rect(bx, by, bw, bh, stroke=1, fill=1)
    creds = [
        ("2014", "Tahun Berdiri", "Akta No. 33 • 15 Sep 2014"),
        ("9179/PEP/2026", "e-CHSEMS Migas", "Risiko Sedang & Tinggi"),
        ("ISO TRIO", "9001 • 14001 • 45001", "Mutu, Lingkungan & K3"),
        ("0220104260475", "NIB & 21 KBLI", "Palembang & Karawang"),
    ]
    col_w = (bw - 24) / 4
    for idx, (big, mid, sub) in enumerate(creds):
        cx = bx + 12 + idx * col_w
        c.setFillColor(ACCENT)
        c.setFont("BSM-Bold", 11.5)
        c.drawString(cx, by + 62, big)
        c.setFillColor(PAPER)
        c.setFont("BSM-Bold", 8.2)
        c.drawString(cx, by + 42, mid)
        c.setFillColor(ON_MUTED)
        c.setFont("BSM", 7.2)
        c.drawString(cx, by + 26, sub)

    c.setFillColor(ON_MUTED)
    c.setFont("BSM", 8)
    c.drawString(42, 44, "Kantor Pusat Palembang  •  Kantor Cabang Karawang  •  ptbsm.inc@gmail.com")
    c.setFillColor(RED)
    c.rect(W - 74, 38, 32, 20, stroke=0, fill=1)
    c.setFillColor(PAPER)
    c.setFont("BSM-Bold", 8)
    c.drawCentredString(W - 58, 45, "2026")
    c.showPage()


def page_02_toc_foreword(c: canvas.Canvas):
    page_frame(c, 2, "Bab 01 Daftar Isi & Bab 02 Kata Pengantar")
    y = heading(c, "Bab 01 • Struktur Buku Resmi", "Daftar Isi Company Profile", H - 86)

    toc = [
        ("01", "Daftar Isi", "Struktur 10 bab buku Company Profile", "Hal. 02"),
        ("02", "Kata Pengantar", "Komitmen manajemen, K3 & sinergi mitra", "Hal. 02"),
        ("03", "Profil Perusahaan", "Identitas korporasi, kemitraan & kantor", "Hal. 03"),
        ("04", "Visi dan Misi", "Visi nasional beretika & 4 misi usaha", "Hal. 04"),
        ("05", "Nilai Perusahaan", "Prinsip Industri 4.5 & budaya AKHLAK", "Hal. 04"),
        ("06", "Data Perusahaan", "Akta, SK AHU, NIB, SPPKP & 21 KBLI", "Hal. 05"),
        ("07", "Dokumen Perusahaan", "e-CHSEMS, Trio ISO, SIUJPTL & SKTTK", "Hal. 06"),
        ("08", "Daftar Pengalaman", "34 riwayat kontrak (2017 – Feb 2026)", "Hal. 07"),
        ("09", "Our Product", "16 produk fabrikasi, karoseri & sipil", "Hal. 08"),
        ("10", "Dokumentasi & Kontak", "9 klaster proyek lapangan, FAT & kontak", "Hal. 09–10"),
    ]
    col_w = (W - 96) / 2
    row_h = 34
    start_y = y
    for i, (code, title, desc, pg) in enumerate(toc):
        col = i // 5
        row = i % 5
        rx = 42 + col * (col_w + 12)
        ry = start_y - row * (row_h + 5)
        c.setFillColor(PAPER)
        c.setStrokeColor(LINE)
        c.rect(rx, ry - row_h, col_w, row_h, stroke=1, fill=1)
        c.setFillColor(NAVY)
        c.rect(rx, ry - row_h, 24, row_h, stroke=0, fill=1)
        c.setFillColor(PAPER)
        c.setFont("BSM-Bold", 8.5)
        c.drawCentredString(rx + 12, ry - 20, code)
        c.setFillColor(NAVY)
        c.setFont("BSM-Bold", 8.6)
        c.drawString(rx + 30, ry - 13, title)
        c.setFillColor(RED)
        c.setFont("BSM-Bold", 7)
        c.drawRightString(rx + col_w - 7, ry - 13, pg)
        c.setFillColor(MUTED)
        c.setFont("BSM", 6.8)
        c.drawString(rx + 30, ry - 25, desc[:54])

    y = start_y - 5 * (row_h + 5) - 18
    y = heading(c, "Bab 02 • Pengantar Manajemen", "Komitmen Konstruksi, K3 & Kemitraan", y)

    foreword = [
        "PT Berjaya Sukses Makmur merupakan perusahaan yang terus bertumbuh dan berperan aktif dalam pembangunan di tanah air melalui pengalaman serta proses pembelajaran berkelanjutan dari tahun ke tahun sesuai rencana strategis perusahaan.",
        "Melayani kebutuhan barang dan jasa konstruksi terbaik dicapai melalui komitmen penuh PT Berjaya Sukses Makmur, penerapan manajemen serta teknologi konstruksi yang efektif dan efisien, serta dukungan seluruh mitra perusahaan.",
        "Komitmen BSM dalam menuntaskan setiap karya konstruksi bertumpu pada ketelitian perencanaan, pelaksanaan, dan pengendalian proyek dengan mengutamakan standar Keselamatan dan Kesehatan Kerja (K3) serta Lingkungan Kerja.",
        "Keberhasilan penyelesaian setiap pekerjaan juga dibangun melalui kerja sama harmonis dengan seluruh mitra kerja perusahaan — mulai dari penyuplai material, sub-kontraktor, dukungan perbankan, hingga SDM berkompetensi tinggi.",
    ]
    for para in foreword:
        y = paragraph(c, para, 42, y, W - 84, size=9, lead=13.8, color=INK_SOFT) - 8

    assert y > 56, f"Page 2 overflow: {y}"
    c.showPage()


def page_03_profile(c: canvas.Canvas):
    page_frame(c, 3, "Bab 03 Profil Perusahaan")
    y = heading(
        c,
        "Bab 03 • Identitas & Jangkauan Operasional",
        "Profil PT Berjaya Sukses Makmur",
        H - 86,
    )
    y = paragraph(
        c,
        "PT Berjaya Sukses Makmur bergerak di bidang General Supplier dan Kontraktor Teknik (Mekanikal, Elektrikal, Sipil, Fabrikasi Logam & Trading) yang melayani perusahaan kecil, menengah, hingga korporasi besar, baik sektor swasta, BUMN/migas, maupun instansi pemerintahan.",
        42,
        y,
        W - 84,
        size=9.3,
        lead=14.2,
        color=INK_SOFT,
    ) - 10
    y = paragraph(
        c,
        "Saat ini PT Berjaya Sukses Makmur memfokuskan keunggulan utama di bidang Elektrikal dan Sipil di samping melayani kebutuhan mekanikal, perpipaan, dan pengadaan sesuai spesifikasi mitra — dengan tujuan menjadi pilihan utama melalui pelayanan profesional, mutu terukur, dan integritas penuh.",
        42,
        y,
        W - 84,
        size=9.3,
        lead=14.2,
        color=INK_SOFT,
    ) - 16

    y = box_card(
        c,
        42,
        y,
        W - 84,
        "Kemitraan Pemasaran & Dukungan Teknis — PT Triguna Mandala",
        "PT Berjaya Sukses Makmur bekerja sama dengan PT Triguna Mandala (berkedudukan di Jakarta) sebagai local partner perwakilan wilayah Sumatera Selatan hingga Jambi untuk memasarkan produk dari merek terkemuka dunia serta memperluas dukungan servis workshop dan peralatan pembangkit industri.",
        "SINERGI PRINSIPAL & DISTRIBUSI REGIONAL",
    ) - 14

    col_w = (W - 96) / 2
    y_left = box_card(
        c,
        42,
        y,
        col_w,
        "Kantor Pusat — Palembang",
        "Komplek Kedamaian Permai Blok II No. 1, RT 010 / RW 002, Kel. Bukit Sangkal, Kec. Kalidoni, Palembang, Sumatera Selatan 30114.\nTelepon: 0821-8396-5979\nEmail: ptbsm.inc@gmail.com",
        "HEAD OFFICE • SUMATERA SELATAN",
        NAVY,
    )
    y_right = box_card(
        c,
        42 + col_w + 12,
        y,
        col_w,
        "Kantor Cabang — Karawang",
        "Sentraland Residence 2, Perumnas Bumi Telukjambe No. 09, Telukjambe Timur, Karawang, Jawa Barat 41360.\nWhatsApp Proyek: +62 812-1265-9303\nEmail: ptbsmjakarta.inc@gmail.com",
        "BRANCH OFFICE • JAWA BARAT",
        RED,
    )
    y = min(y_left, y_right) - 16

    label(c, "LIMA PILAR BIDANG USAHA TERINTEGRASI", 42, y, NAVY, 8)
    pillars = [
        ("01", "Kontraktor Elektrikal & Jaringan 6–20 kV", "Instalasi RS, perumahan, SKTM/SUTM 6–20 kV & perizinan SLO."),
        ("02", "Panel LV/MV, RMU & Transformator Daya", "Upgrading gardu 13,8 kV, kubikel MV, SDP/COS, trafo & oil treatment."),
        ("03", "Mekanikal, Perpipaan Migas, RIG & Hydrant", "Pipa air injeksi, trunkline, transmisi RIG, hydrant, MCFA & kompresor."),
        ("04", "General Supplier & Suku Cadang Industri", "Control valve, regulator BigJoe, instrumentasi, pompa & material WOWS."),
        ("05", "Sipil, Fabrikasi Logam & Karoseri Armada", "Tangki 7.000–10.000 L, karoseri tangki/bak dump, conveyor, blower & U-Ditch."),
    ]
    cur = y - 10
    for code, pt, pd in pillars:
        c.setFillColor(PAPER)
        c.setStrokeColor(LINE)
        c.rect(42, cur - 30, W - 84, 30, stroke=1, fill=1)
        c.setFillColor(RED)
        c.setFont("BSM-Bold", 8.5)
        c.drawString(52, cur - 18, f"PILAR {code}")
        c.setFillColor(NAVY)
        c.setFont("BSM-Bold", 8.6)
        c.drawString(106, cur - 13, pt)
        c.setFillColor(INK_SOFT)
        c.setFont("BSM", 7.8)
        c.drawString(106, cur - 24, pd)
        cur -= 34

    assert cur > 54, f"Page 3 overflow: {cur}"
    c.showPage()


def page_04_vision_values(c: canvas.Canvas):
    page_frame(c, 4, "Bab 04 Visi Misi & Bab 05 Nilai Perusahaan")
    y = heading(c, "Bab 04 • Arah Strategis Korporasi", "Visi & Misi Perusahaan", H - 86)

    # Vision dark banner
    vh = 84
    c.setFillColor(NAVY)
    c.rect(42, y - vh, W - 84, vh, stroke=0, fill=1)
    c.setFillColor(RED)
    c.rect(42, y - vh, 4, vh, stroke=0, fill=1)
    label(c, "VISI PT BERJAYA SUKSES MAKMUR", 58, y - 18, ACCENT, 7.8)
    paragraph(
        c,
        "“Menjadi salah satu Perusahaan Nasional yang berkembang serta bermanfaat dan mengedepankan etika bisnis yang bisa dipertanggungjawabkan untuk memenuhi kebutuhan Dunia Migas dan Industri.”",
        58,
        y - 28,
        W - 116,
        size=10.2,
        lead=15,
        color=PAPER,
        bold=True,
    )
    y -= vh + 14

    label(c, "EMPAT FOKUS MISI PERUSAHAAN", 42, y, RED, 7.8)
    missions = [
        "01. Membangun bisnis yang sehat serta meningkatkan aset dan omset perusahaan secara berkelanjutan.",
        "02. Meluaskan jaringan kemitraan serta memberikan pelayanan terbaik di bidang Migas dan Industri.",
        "03. Menjalankan aktivitas bekerja sebagai bagian dari ibadah dengan integritas dan tanggung jawab.",
        "04. Memberikan dan meningkatkan kesejahteraan seluruh tim perusahaan.",
    ]
    cur = y - 10
    for m in missions:
        cur = paragraph(c, m, 42, cur, W - 84, size=9, lead=13.5, color=INK, bold=False) - 5

    y = cur - 12
    y = heading(c, "Bab 05 • Budaya & Etika Kerja", "Nilai Inti Perusahaan (AKHLAK, Profesional & Disiplin)", y)
    y = box_card(
        c,
        42,
        y,
        W - 84,
        "Prinsip Kerja Operasional",
        "Penggunaan Alat Teknologi Industri 4.5, Cepat, Tanggap dan Tanggung Jawab.",
        "PEDOMAN EKSEKUSI LAPANGAN",
        NAVY,
    ) - 12

    values = [
        ("A — Amanah", "Memegang teguh kepercayaan yang diberikan mitra dan pemberi kerja."),
        ("K — Kompeten", "Terus belajar dan mengembangkan kapabilitas teknis tim di lapangan."),
        ("H — Harmonis", "Saling peduli, menjaga keselamatan bersama, dan menghargai perbedaan."),
        ("L — Loyal", "Berdedikasi tinggi dan mengutamakan kepentingan mutu pekerjaan."),
        ("A — Adaptif", "Terus berinovasi dan sigap menghadapi tantangan teknis lapangan."),
        ("K — Kolaboratif", "Membangun kerja sama sinergis dengan klien, prinsipal, dan pemasok."),
        ("P — Profesionalitas", "Menempatkan standar kualitas, K3, dan etika bisnis di setiap kontrak."),
        ("D — Disiplin", "Melaksanakan tahapan pekerjaan secara terukur dan tepat waktu."),
    ]
    col_w = (W - 96) / 2
    row_h = 38
    for i, (vt, vd) in enumerate(values):
        col = i % 2
        row = i // 2
        vx = 42 + col * (col_w + 12)
        vy = y - row * (row_h + 6)
        c.setFillColor(PAPER)
        c.setStrokeColor(LINE)
        c.rect(vx, vy - row_h, col_w, row_h, stroke=1, fill=1)
        c.setFillColor(RED)
        c.rect(vx, vy - row_h, 3, row_h, stroke=0, fill=1)
        c.setFillColor(NAVY)
        c.setFont("BSM-Bold", 8.5)
        c.drawString(vx + 10, vy - 14, vt)
        paragraph(c, vd, vx + 10, vy - 17, col_w - 18, size=7.4, lead=10.2, color=INK_SOFT)

    final_y = y - 4 * (row_h + 6)
    assert final_y > 54, f"Page 4 overflow: {final_y}"
    c.showPage()


def page_05_corporate_data(c: canvas.Canvas):
    page_frame(c, 5, "Bab 06 Data Perusahaan & 21 KBLI")
    y = heading(c, "Bab 06 • Legalitas Administrasi Badan Hukum", "Data Pokok Perusahaan & Klasifikasi KBLI", H - 86)

    facts = [
        ("Nama Badan Usaha", "PT Berjaya Sukses Makmur"),
        ("Akta Pendirian", "No. 33 • Tanggal 15 September 2014 • Notaris Juhaedi, SH."),
        ("SK Badan Hukum (AHU)", "AHU-10.04738.PENDIRIAN-PT.2014"),
        ("Akta Perubahan", "No. 24.- • Tanggal 09 Oktober 2020 • Notaris Bambang Ariawan, SH."),
        ("Nomor Induk Berusaha (NIB)", "0220104260475 (Berbasis Risiko / OSS — 21 Kode KBLI Aktif)"),
        ("Surat Pengukuhan PKP (SPPKP)", "S-2743PKP/WPJ.03/KP.0203/2015 • Status PKP & NPWP Terdaftar"),
        ("Kantor Pusat (Palembang)", "Komp. Kedamaian Permai Blok II No. 1, Kalidoni, Palembang 30114"),
        ("Kantor Cabang (Karawang)", "Sentraland Residence 2 No. 09, Telukjambe Timur, Karawang 41360"),
    ]
    for k, v in facts:
        c.setFillColor(PAPER)
        c.setStrokeColor(LINE)
        c.rect(42, y - 24, W - 84, 24, stroke=1, fill=1)
        c.setFillColor(NAVY)
        c.setFont("BSM-Bold", 8)
        c.drawString(52, y - 15, k)
        c.setFillColor(INK)
        c.setFont("BSM", 8)
        c.drawString(212, y - 15, v)
        y -= 27

    y -= 10
    label(c, "21 KODE KBLI TERDAFTAR PADA LAMPIRAN NIB (0220104260475)", 42, y, RED, 8)
    y -= 8
    groups = [
        (
            "1. Konstruksi Jaringan Listrik, Mekanikal & Sipil (11 KBLI)",
            "Instalasi tenaga listrik, jaringan distribusi/transmisi, perpipaan migas/utilitas, jalan & bangunan sipil.",
            "KBLI: 35113 • 42204 • 43223 • 43292 • 43299 • 41019 • 42101 • 42915 • 42916 • 43120 • 43901",
        ),
        (
            "2. Reparasi & Pemeliharaan Mesin, Transformator & Elektronika (5 KBLI)",
            "Perbaikan transformator daya, motor listrik, kontrol instrumen elektronik/optik & mesin industri.",
            "KBLI: 33121 • 33122 • 33131 • 33141 • 33149",
        ),
        (
            "3. Perdagangan Besar Peralatan Teknik & General Supplier (5 KBLI)",
            "Pengadaan mesin, suku cadang migas/industri, logam konstruksi & perdagangan berbagai macam barang.",
            "KBLI: 46100 • 46599 • 46620 • 46693 • 46900",
        ),
    ]
    for gt, gd, gc in groups:
        y = box_card(c, 42, y, W - 84, gt, f"{gd}\n{gc}", "", NAVY) - 8

    y = paragraph(
        c,
        "Pemberi Kerja Tercatat: PT Pertamina EP (Prabumulih, Jambi/PHR Zona 1, Pendopo, Ramba, Limau), PT Yili Indonesia Dairy, PT Leighton Contractors Indonesia, PT Motive Mulia, Kemenkumham, GIIC & KITIC Cikarang.",
        42,
        y - 4,
        W - 84,
        size=7.8,
        lead=11.5,
        color=MUTED,
    )
    assert y > 54, f"Page 5 overflow: {y}"
    c.showPage()


def page_06_documents_hse(c: canvas.Canvas):
    page_frame(c, 6, "Bab 07 Dokumen Perusahaan & Sertifikasi K3")
    y = heading(
        c,
        "Bab 07 • Kualifikasi K3 Migas, ISO & Kompetensi Teknik",
        "Dokumen Perusahaan & Sertifikasi Resmi",
        H - 86,
    )
    y = paragraph(
        c,
        "Seluruh dokumen izin usaha, sertifikat manajemen mutu/lingkungan/K3, serta kualifikasi kontraktor hulu migas di bawah ini siap dilampirkan dalam bundel prakualifikasi vendor (CIVD / e-Procurement).",
        42,
        y,
        W - 84,
        size=9,
        lead=13.8,
        color=INK_SOFT,
    ) - 12

    certs = [
        (
            "Sertifikat e-CHSEMS PT Pertamina EP",
            "Penilaian 6 Maret 2026 — Lulus Kategori Risiko Sedang dan Tinggi untuk pelaksanaan pekerjaan konstruksi dan jasa penunjang di lingkungan hulu migas.",
            "NO. 9179/PEP/2026  •  BERLAKU S.D. 22 DESEMBER 2027",
        ),
        (
            "ISO 9001:2015 — Sistem Manajemen Mutu",
            "Standar pengendalian mutu terukur untuk pekerjaan konstruksi elektrikal, mekanikal, fabrikasi, dan pengadaan barang.",
            "KIS REGISTERED  •  QUALITY MANAGEMENT SYSTEM",
        ),
        (
            "ISO 14001:2015 — Sistem Manajemen Lingkungan",
            "Komitmen pengelolaan dan perlindungan lingkungan kerja pada setiap lokasi proyek lapangan maupun bengkel operasional.",
            "KIS REGISTERED  •  ENVIRONMENTAL MANAGEMENT SYSTEM",
        ),
        (
            "ISO 45001:2018 — Sistem Manajemen K3",
            "Penerapan keselamatan dan kesehatan kerja personel secara disiplin pada pekerjaan tegangan menengah, perpipaan, dan rigging.",
            "KIS REGISTERED  •  OH&S MANAGEMENT SYSTEM",
        ),
        (
            "SIUJPTL / IUJPTL — Jasa Penunjang Tenaga Listrik",
            "Perizinan berusaha dan rekomendasi teknis bidang instalasi serta pemeliharaan jaringan/peralatan tenaga listrik.",
            "PERIZINAN TEKNIS KETENAGALISTRIKAN & ESDM",
        ),
        (
            "4 Sertifikat Kompetensi Tenaga Teknik Kelistrikan (SKTTK APEI)",
            "Dukungan personel teknik kelistrikan bersertifikat kompetensi resmi APEI untuk fungsi pelaksanaan dan pengawasan.",
            "PERSONEL TEKNIK BERSERTIFIKAT KOMPETENSI",
        ),
    ]
    for title, desc, meta in certs:
        y = box_card(c, 42, y, W - 84, title, desc, meta, RED if "e-CHSEMS" in title else NAVY) - 8

    assert y > 54, f"Page 6 overflow: {y}"
    c.showPage()


def page_07_experience(c: canvas.Canvas):
    page_frame(c, 7, "Bab 08 Daftar Pengalaman Kerja")
    y = heading(
        c,
        "Bab 08 • Rekam Kontrak Terverifikasi (2017 – Februari 2026)",
        "Sorotan dari 34 Daftar Pengalaman Kerja & Pengadaan",
        H - 86,
    )
    y = paragraph(
        c,
        "Tabel berikut menampilkan 14 kontrak representatif dari total 34 riwayat pekerjaan konstruksi elektrikal, panel/trafo, mekanikal perpipaan, dan pengadaan yang dapat ditelusuri lengkap di situs web resmi kami.",
        42,
        y,
        W - 84,
        size=8.8,
        lead=13,
        color=INK_SOFT,
    ) - 10

    rows = [
        ("#34", "20 Feb 2026", "Jasa Perizinan, SLO Upgrade Daya 7.500 ke 10.390 kVA & Kabel Primer 20 kV Trafo 3.150 kVA", "PT Yili Indonesia Dairy"),
        ("#33", "20 Feb 2026", "Pengadaan Material Upgrade Daya 10.390 kVA & Kabel Primer Trafo 20 kV Single Core", "PT Yili Indonesia Dairy"),
        ("#31", "22 Sep 2025", "Pemasangan Baru Daya 197 kVA, Penarikan Kabel JTR, Panel Utama COS & Capacitor Bank", "PT Motive Mulia"),
        ("#30", "28 Jul 2025", "Pekerjaan Normalisasi Jaringan SKTM Tegangan Menengah Temporary", "PT Leighton Contractors"),
        ("#29", "02 Jun 2025", "Jasa Pengadaan dan Penggantian Panel SDP High Frequency Welding", "Cikarang, Jawa Barat"),
        ("#28", "24 Apr 2025", "Penggantian Packing dan Treatment Oil Transformator Daya", "Kemenkumham Jakarta"),
        ("#27", "14 Apr 2025", "Jasa Pemeliharaan & Pengecekan Komponen Listrik Tegangan Menengah & Rendah", "KITIC Deltamas Cikarang"),
        ("#32", "14 Jan 2025", "Instalasi Jaringan Listrik Temporary Kapasitas 520 kVA", "GIIC Cikarang"),
        ("#26", "22 Jan 2024", "Jasa Pengadaan & Pemasangan Gardu Ring Main Unit (RMU) Struktur Sungai Gelam", "PHR Zona 1 Field Jambi"),
        ("#24", "25 Okt 2023", "Pengadaan Jasa Upgrading Gardu Listrik Tegangan Menengah 13,8 kV Pendopo Field", "Pertamina EP Pendopo"),
        ("#23", "25 Okt 2023", "Penggantian Unit Transformator Area Talang Jimar, Tanjung Tiga & Ogan", "Pertamina EP Prabumulih"),
        ("#16", "19 Mei 2023", "Pekerjaan Penyisipan Pipa Trunkline Migas Jalur Bajubang – Tempino", "Pertamina EP Jambi"),
        ("#05", "31 Des 2020", "Pengadaan & Instalasi Auto Recloser Proteksi Jaringan MV Area Ramba Camp", "Pertamina EP Ramba"),
        ("#01", "08 Jan 2017", "Upgrading Fasilitas Produksi Booster Station Niru c/w Valve, Flange & Fitting", "Pertamina EP Limau"),
    ]

    # Table header
    c.setFillColor(NAVY)
    c.rect(42, y - 22, W - 84, 22, stroke=0, fill=1)
    c.setFillColor(PAPER)
    c.setFont("BSM-Bold", 7.5)
    c.drawString(48, y - 14, "NO")
    c.drawString(78, y - 14, "TANGGAL")
    c.drawString(142, y - 14, "URAIAN PEKERJAAN / PENGADAAN")
    c.drawString(424, y - 14, "PEMBERI KERJA / LOKASI")
    y -= 22

    row_h = 33
    for idx, (no, dt, desc, client) in enumerate(rows):
        c.setFillColor(PAPER if idx % 2 == 0 else PAGE_BG)
        c.setStrokeColor(LINE)
        c.rect(42, y - row_h, W - 84, row_h, stroke=1, fill=1)
        c.setFillColor(RED)
        c.setFont("BSM-Bold", 7.4)
        c.drawString(48, y - 14, no)
        c.setFillColor(MUTED)
        c.setFont("BSM", 7.2)
        c.drawString(78, y - 14, dt)
        paragraph(c, desc, 142, y - 5, 274, size=7.5, lead=10.5, color=INK, bold=False)
        paragraph(c, client, 424, y - 6, 124, size=7.4, lead=10.2, color=NAVY, bold=True)
        y -= row_h

    y = paragraph(
        c,
        "Seluruh 34 catatan kontrak (termasuk pengadaan control valve, BigJoe Fisher, sucker rod, swab cup, FCI inserts & pemeliharaan instrumentasi) tersedia interaktif di berjaya-company-profile.vercel.app/portofolio.",
        42,
        y - 8,
        W - 84,
        size=7.6,
        lead=11,
        color=MUTED,
    )
    assert y > 54, f"Page 7 overflow: {y}"
    c.showPage()


def page_08_our_product(c: canvas.Canvas):
    page_frame(c, 8, "Bab 09 Our Product — Katalog Fabrikasi & Karoseri")
    y = heading(
        c,
        "Bab 09 • Katalog Produksi Bengkel & Rekondisi",
        "Our Product: 16 Produk Fabrikasi Logam & Karoseri",
        H - 86,
    )
    y = paragraph(
        c,
        "Divisi Fabrikasi & Karoseri PT Berjaya Sukses Makmur mengerjakan pembuatan tangki industri, karoseri armada, komponen mesin proses pabrik, rekondisi alat berat, hingga cetakan beton pracetak.",
        42,
        y,
        W - 84,
        size=9,
        lead=13.5,
        color=INK_SOFT,
    ) - 12

    photos = [
        (ENH / "produk-tangki-gandeng-industri-enhanced.jpg", "Tangki Gandeng & Tangki Industri"),
        (ENH / "produk-body-screw-conveyor-enhanced.jpg", "Body Screw Conveyor & Mesin Proses"),
        (ENH / "produk-cetakan-uditch-sipil-enhanced.jpg", "Cetakan Baja U-Ditch / Mal Sipil"),
    ]
    pw = (W - 104) / 3
    ph = 104
    for i, (p_img, cap) in enumerate(photos):
        px = 42 + i * (pw + 10)
        c.setFillColor(PAPER)
        c.setStrokeColor(LINE)
        c.rect(px, y - ph - 22, pw, ph + 22, stroke=1, fill=1)
        if p_img.exists():
            c.drawImage(str(p_img), px + 1, y - ph, width=pw - 2, height=ph - 1, preserveAspectRatio=False)
        c.setFillColor(NAVY)
        c.rect(px, y - ph - 22, pw, 22, stroke=0, fill=1)
        c.setFillColor(PAPER)
        c.setFont("BSM-Bold", 7)
        c.drawString(px + 7, y - ph - 14, cap)
    y -= ph + 36

    label(c, "DAFTAR LENGKAP 16 ITEM PRODUKSI & KAROSERI", 42, y, RED, 7.8)
    items = [
        ("01. Tangki Kapasitas 10.000 Liter", "Tangki & Bejana"),
        ("02. Tangki Kapasitas 7.000 Liter", "Tangki & Bejana"),
        ("03. Tangki Gandeng Industri", "Tangki & Bejana"),
        ("04. Tangki Mobil untuk CPO", "Karoseri Armada"),
        ("05. Karoseri Perbaikan Tangki Mobil", "Karoseri Armada"),
        ("06. Karoseri Perbaikan Bak Mobil", "Karoseri Armada"),
        ("07. Struktur Bak Dump Mobil", "Karoseri Armada"),
        ("08. Trailer Gandeng UCB", "Peralatan Khusus"),
        ("09. Lori Kapasitas 2,75 Ton", "Peralatan Khusus"),
        ("10. Bucket SK 200 Kobelco", "Alat Berat"),
        ("11. Bucket Chipping", "Alat Berat"),
        ("12. Body & Screw Conveyor", "Mesin Proses"),
        ("13. Thrusher Drum", "Mesin Proses"),
        ("14. ID Fan Blower", "Mesin Proses"),
        ("15. Shell Cyclone Baja", "Mesin Proses"),
        ("16. Cetakan U-Ditch / Mal Gorong-gorong", "Konstruksi Sipil"),
    ]
    col_w = (W - 96) / 2
    row_h = 34
    cur = y - 10
    for i, (nm, cat) in enumerate(items):
        col = i % 2
        row = i // 2
        ix = 42 + col * (col_w + 12)
        iy = cur - row * (row_h + 5)
        c.setFillColor(PAPER)
        c.setStrokeColor(LINE)
        c.rect(ix, iy - row_h, col_w, row_h, stroke=1, fill=1)
        c.setFillColor(NAVY)
        c.setFont("BSM-Bold", 8.2)
        c.drawString(ix + 10, iy - 14, nm)
        c.setFillColor(RED)
        c.setFont("BSM-Bold", 7)
        c.drawString(ix + 10, iy - 26, cat.upper())

    final_y = cur - 8 * (row_h + 5)
    assert final_y > 54, f"Page 8 overflow: {final_y}"
    c.showPage()


def page_09_documentation(c: canvas.Canvas):
    page_frame(c, 9, "Bab 10 Dokumentasi Pekerjaan & FAT")
    y = heading(
        c,
        "Bab 10 • Bukti Eksekusi Lapangan & Workshop",
        "9 Klaster Dokumentasi Proyek & Factory Acceptance Test",
        H - 86,
    )

    doc_photos = [
        (ENH / "proyek-panel-kubikel-mv-enhanced.jpg", "Switchgear & Kubikel MV"),
        (ENH / "proyek-perpipaan-injeksi-migas-enhanced.jpg", "Perpipaan Air Injeksi Migas"),
        (ENH / "proyek-transmisi-rig-ramba-enhanced.jpg", "Transmisi RIG Ramba Field"),
    ]
    pw = (W - 104) / 3
    ph = 96
    for i, (p_img, cap) in enumerate(doc_photos):
        px = 42 + i * (pw + 10)
        c.setFillColor(PAPER)
        c.setStrokeColor(LINE)
        c.rect(px, y - ph - 20, pw, ph + 20, stroke=1, fill=1)
        if p_img.exists():
            c.drawImage(str(p_img), px + 1, y - ph, width=pw - 2, height=ph - 1, preserveAspectRatio=False)
        c.setFillColor(NAVY)
        c.rect(px, y - ph - 20, pw, 20, stroke=0, fill=1)
        c.setFillColor(PAPER)
        c.setFont("BSM-Bold", 7)
        c.drawString(px + 7, y - ph - 13, cap)
    y -= ph + 32

    clusters = [
        ("01. Upgrading Gardu Listrik 13,8 kV Pendopo Field", "Ruang gardu 13,8 kV, kubikel MV, battery charger & rangkaian FAT bersama Pertamina EP."),
        ("02. Jaringan Elektrikal 6 kV, 13,8 kV & 20 kV SKTM–SUTM", "Penarikan kabel tanah/udara, terminasi tiga fasa, upgrade daya s.d. 10.390 kVA & SLO."),
        ("03. Instalasi Panel Switchgear, RMU & Transformator Daya", "Gardu RMU Sungai Gelam Jambi, penggantian trafo Prabumulih, SDP/COS & oil treatment."),
        ("04. Instalasi Elektrikal Fasilitas Kesehatan & Rumah Sakit", "Distribusi kabel/konduit plafon, pencahayaan lobi/koridor & kelistrikan ruang rawat inap."),
        ("05. Perpipaan Air Injeksi & Trunkline Lapangan Migas", "Pengelasan pipa injeksi Prabumulih Field, penyisipan trunkline Bajubang–Tempino & FAT valve."),
        ("06. Instalasi Transmisi RIG Pertamina EP Ramba Field", "Pemeriksaan workshop & instalasi unit transmisi mekanis serta tangki hidromatik mobile RIG."),
        ("07. Fabrikasi Fire Tube & Perbaikan Heater Treater", "Fabrikasi fire tube baja, perakitan panel instrumen & uji fungsi untuk SP Tanjung Laban."),
        ("08. Sistem Hydrant Pemadam & Jaringan Pipa Kompresor", "Ruang pompa pemadam, pillar/box hydrant, panel MCFA fire alarm & air receiver tank."),
        ("09. Distribusi Listrik & PJU Kawasan Perumahan", "Pemasangan outdoor feeder pillar, jalur distribusi hunian & penerangan jalan lingkungan."),
    ]
    for ct, cd in clusters:
        c.setFillColor(PAPER)
        c.setStrokeColor(LINE)
        c.rect(42, y - 38, W - 84, 38, stroke=1, fill=1)
        c.setFillColor(RED)
        c.rect(42, y - 38, 3, 38, stroke=0, fill=1)
        c.setFillColor(NAVY)
        c.setFont("BSM-Bold", 8.4)
        c.drawString(52, y - 14, ct)
        c.setFillColor(INK_SOFT)
        c.setFont("BSM", 7.6)
        c.drawString(52, y - 28, cd)
        y -= 43

    assert y > 54, f"Page 9 overflow: {y}"
    c.showPage()


def page_10_contact_rfq(c: canvas.Canvas):
    page_frame(c, 10, "Kontak Resmi & Registrasi Vendor")
    y = heading(
        c,
        "Undangan Tender • Prakualifikasi Vendor • RFQ",
        "Hubungi Kantor Operasional PT Berjaya Sukses Makmur",
        H - 86,
    )
    y = paragraph(
        c,
        "Tim engineering, estimasi, dan administrasi tender kami siap merespons undangan prakualifikasi vendor, pengiriman BoQ/gambar teknis, maupun jadwal peninjauan lokasi di wilayah Sumatera dan Jawa.",
        42,
        y,
        W - 84,
        size=9.3,
        lead=14.2,
        color=INK_SOFT,
    ) - 16

    y = box_card(
        c,
        42,
        y,
        W - 84,
        "Kantor Pusat — Palembang (Sumatera Selatan)",
        "Komplek Kedamaian Permai Blok II No. 1, RT 010 / RW 002, Kel. Bukit Sangkal, Kec. Kalidoni, Kota Palembang, Sumatera Selatan 30114\nTelepon Kantor Pusat: 0821-8396-5979  •  Email Resmi: ptbsm.inc@gmail.com",
        "KOORDINASI KORPORAT, HULU MIGAS SUMBAGSEL & JAMBI",
        NAVY,
    ) - 12

    y = box_card(
        c,
        42,
        y,
        W - 84,
        "Kantor Cabang — Karawang (Jawa Barat)",
        "Sentraland Residence 2, Perumnas Bumi Telukjambe No. 09, Telukjambe Timur, Karawang, Jawa Barat 41360\nWhatsApp Proyek Terkonfirmasi: +62 812-1265-9303  •  Email Cabang: ptbsmjakarta.inc@gmail.com",
        "KOORDINASI KAWASAN INDUSTRI KARAWANG, CIKARANG, JAKARTA & JAWA BARAT",
        RED,
    ) - 16

    y = box_card(
        c,
        42,
        y,
        W - 84,
        "Kelengkapan Paket Dokumen Prakualifikasi Vendor",
        "Salinan resmi Akta Pendirian & Perubahan, SK Kemenkumham (AHU), NIB & Lampiran 21 KBLI, NPWP & SPPKP, Sertifikat ISO 9001 / 14001 / 45001, SIUJPTL / IUJPTL, SKTTK APEI, serta Sertifikat e-CHSEMS PT Pertamina EP No. 9179/PEP/2026 siap dikirimkan sesuai prosedur evaluasi pemberi kerja.",
        "SIAP AUDIT & REGISTRASI VENDOR (CIVD / E-PROCUREMENT)",
        NAVY,
    ) - 22

    # Closing banner
    bh = 74
    c.setFillColor(DEEP)
    c.rect(42, y - bh, W - 84, bh, stroke=0, fill=1)
    c.setFillColor(RED)
    c.rect(42, y - bh, 4, bh, stroke=0, fill=1)
    label(c, "PORTAL DIGITAL & KATALOG INTERAKTIF", 58, y - 22, ACCENT, 8)
    paragraph(
        c,
        f"Kunjungi {ORIGIN} untuk menelusuri 34 riwayat kontrak, galeri foto beresolusi tinggi, dan mengirim brief RFQ langsung.",
        58,
        y - 32,
        W - 116,
        size=9,
        lead=13.5,
        color=PAPER,
        bold=True,
    )
    c.linkURL(ORIGIN, (42, y - bh, W - 42, y), relative=0)
    assert y - bh > 54, f"Page 10 overflow: {y - bh}"
    c.showPage()


def build_pdf():
    c = canvas.Canvas(str(OUT), pagesize=A4, pageCompression=1)
    c.setTitle("Company Profile 2026 — PT Berjaya Sukses Makmur")
    c.setAuthor("PT Berjaya Sukses Makmur")
    c.setSubject("Company Profile Resmi Edisi 2026 — 10 Bab Lengkap Sesuai Daftar Isi")

    page_01_cover(c)
    page_02_toc_foreword(c)
    page_03_profile(c)
    page_04_vision_values(c)
    page_05_corporate_data(c)
    page_06_documents_hse(c)
    page_07_experience(c)
    page_08_our_product(c)
    page_09_documentation(c)
    page_10_contact_rfq(c)
    c.save()

    doc = pymupdf.open(OUT)
    assert len(doc) == TOTAL_PAGES
    PREV.mkdir(parents=True, exist_ok=True)
    # Render 5 representative preview thumbnails (Pages 1, 2, 4, 5, 8)
    preview_page_indices = [0, 1, 3, 4, 7]
    for slot, page_idx in enumerate(preview_page_indices, 1):
        pix = doc[page_idx].get_pixmap(matrix=pymupdf.Matrix(1.15, 1.15), alpha=False)
        pix.pil_save(PREV / f"p{slot}.jpg", format="JPEG", quality=84, optimize=True)
    print(
        f"Generated {OUT.relative_to(ROOT)} ({OUT.stat().st_size:,} B, {len(doc)} pages) and 5 preview thumbnails"
    )


def build_withdrawal_notice():
    c = canvas.Canvas(str(LEGACY), pagesize=A4)
    c.setTitle("Edisi 2025 diperbarui — gunakan Company Profile 2026")
    background(c)
    c.setFillColor(NAVY)
    c.rect(0, H - 68, W, 68, fill=1, stroke=0)
    label(c, "PT BERJAYA SUKSES MAKMUR", 42, H - 36, PAPER, 8.5)
    label(c, "PEMBARUAN DOKUMEN RESMI", 42, H - 113, RED, 8)
    paragraph(c, "Company Profile telah diperbarui ke Edisi 2026.", 42, H - 142, W - 84, 20, 27, NAVY, True)
    y = paragraph(
        c,
        "Silakan unduh dokumen Company Profile Edisi 2026 terbaru (10 halaman lengkap mencakup Pengantar, Profil, Visi-Misi, Nilai AKHLAK, Data & Sertifikasi Legalitas, Our Product, serta Rekam Pengalaman Proyek).",
        42,
        H - 210,
        W - 84,
        10.5,
        17,
        INK_SOFT,
    )
    link_y = y - 55
    c.setFillColor(NAVY)
    c.rect(42, link_y - 21, W - 84, 48, fill=1, stroke=0)
    paragraph(c, "Buka Company Profile Edisi 2026 →", 58, link_y + 8, W - 116, 11, 15, PAPER, True)
    c.linkURL(f"{ORIGIN}/company-profile-public-2026.pdf", (42, link_y - 21, W - 42, link_y + 27), relative=0)
    c.save()
    print(f"Updated legacy redirect PDF ({LEGACY.stat().st_size:,} B)")


if __name__ == "__main__":
    build_pdf()
    build_withdrawal_notice()
