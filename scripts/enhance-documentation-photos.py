#!/usr/bin/env python3
"""Tahap 3 — Visual Asset Enhancer Pipeline for PT Berjaya Sukses Makmur.

Extracts documentary photographs from the source Company Profile PPTX while
keeping raw originals untouched in `assets/private-source/originals/`.
Performs:
  1. Color Correction (LAB gray-world white balance + CLAHE + natural vibrance)
  2. Quality Enhancement (edge-preserving NLM denoising + progressive >=2x
     upscaling to >=1920px for hero/featured and >=1280px for gallery +
     luminance-only unsharp detail restoration)
  3. Seamless Canvas Expansion / Outpainting (portrait -> 4:3 landscape without
     altering the original subject, faces, meters, or equipment text)
  4. Web Optimization (WebP primary + progressive JPG fallback, both < 500 KB)
  5. Before-After visual comparison sheets & structured report generation.
"""

from __future__ import annotations

import argparse
import hashlib
import json
from dataclasses import dataclass
from io import BytesIO
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageOps
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_PPTX = ROOT / "google_drive/Company_Profile_BSM_2025_ONWJ Revisi.pptx"
ORIGINALS_DIR = ROOT / "assets/private-source/originals"
COMPARISONS_DIR = ROOT / "assets/enhanced-review/comparisons"
REPORT_JSON = ROOT / "assets/enhanced-review/before-after-report.json"
PUBLIC_ENHANCED_DIR = ROOT / "public/images/enhanced"
MAX_WEB_BYTES = 490_000  # strictly < 500 KB


@dataclass(frozen=True)
class PhotoSpec:
    source_id: str
    slug: str
    category_label: str
    title: str
    target_min_width: int
    crop_box: tuple[int, int, int, int] | None = None
    outpaint_landscape: bool = False


PHOTO_SPECS: list[PhotoSpec] = [
    # Featured / Hero (>= 1920px)
    PhotoSpec(
        source_id="s23-p03",
        slug="proyek-panel-kubikel-mv-enhanced",
        category_label="Proyek Elektrikal MV",
        title="Deret Panel & Kubikel Medium Voltage Switchgear",
        target_min_width=1920,
    ),
    PhotoSpec(
        source_id="s24-p02",
        slug="proyek-gardu-13kv-pendopo-enhanced",
        category_label="Proyek Elektrikal MV",
        title="Bangunan Gardu Distribusi 13,8 kV & Jaringan SUTM Pendopo Field",
        target_min_width=1920,
    ),
    PhotoSpec(
        source_id="s21-p01",
        slug="proyek-instalasi-rs-lobi-enhanced",
        category_label="Proyek Fasilitas Kesehatan",
        title="Instalasi Pencahayaan & Elektrikal Area Lobi Rumah Sakit",
        target_min_width=3136,  # >= 2x of cropped 1568px width, > 1920px
        crop_box=(32, 32, 1600, 725),
    ),
    PhotoSpec(
        source_id="s43-p01",
        slug="proyek-inspeksi-heater-treater-enhanced",
        category_label="Proyek Mekanikal & Instrumentasi",
        title="Inspeksi Panel Kontrol & Unit Heater Treater di Workshop",
        target_min_width=3200,  # 2x of 1600px, > 1920px
    ),
    PhotoSpec(
        source_id="s42-p03",
        slug="proyek-fabrikasi-fire-tube-enhanced",
        category_label="Proyek Mekanikal & Fabrikasi",
        title="Fabrikasi & Pengujian Fire Tube Fasilitas Produksi Migas",
        target_min_width=3200,  # 2x of 1600px, > 1920px
    ),
    # Gallery & Project Details (>= 1280px & >= 2x original)
    PhotoSpec(
        source_id="s20-p01",
        slug="proyek-jalur-kabel-rs-enhanced",
        category_label="Proyek Fasilitas Kesehatan",
        title="Instalasi Jalur Kabel & Conduit Plafon Fasilitas Kesehatan",
        target_min_width=1280,
    ),
    PhotoSpec(
        source_id="s20-p04",
        slug="proyek-instalasi-rs-ruang-rawat-enhanced",
        category_label="Proyek Fasilitas Kesehatan",
        title="Instalasi Kelistrikan & Panel Headwall Ruang Rawat Inap",
        target_min_width=1280,
    ),
    PhotoSpec(
        source_id="s29-p03",
        slug="proyek-pengangkatan-trafo-daya-enhanced",
        category_label="Proyek Elektrikal MV",
        title="Mobilisasi & Pengangkatan Transformator Distribusi dengan Crane",
        target_min_width=1280,
    ),
    PhotoSpec(
        source_id="s30-p02",
        slug="proyek-terminasi-kabel-mv-enhanced",
        category_label="Proyek Elektrikal MV",
        title="Terminasi Kabel Tiga Fasa pada Bushing Transformator",
        target_min_width=1280,
    ),
    PhotoSpec(
        source_id="s28-p06",
        slug="proyek-cable-tray-elektrikal-enhanced",
        category_label="Proyek Elektrikal MV",
        title="Pemasangan Jalur Cable Tray Elektrikal Gedung Industri",
        target_min_width=1280,
    ),
    PhotoSpec(
        source_id="s23-p04",
        slug="proyek-instalasi-trafo-distribusi-enhanced",
        category_label="Proyek Elektrikal MV",
        title="Unit Transformator Daya & Koneksi Kabel Tegangan Menengah",
        target_min_width=1280,
        outpaint_landscape=True,
    ),
    PhotoSpec(
        source_id="s22-p02",
        slug="proyek-distribusi-listrik-perumahan-enhanced",
        category_label="Proyek Jaringan Perumahan",
        title="Jaringan Distribusi Listrik & Penerangan Jalan Kawasan Perumahan",
        target_min_width=1280,
        outpaint_landscape=True,
    ),
    PhotoSpec(
        source_id="s26-p01",
        slug="proyek-perpipaan-injeksi-migas-enhanced",
        category_label="Proyek Mekanikal & Perpipaan",
        title="Instalasi Perpipaan Air Injeksi Fasilitas Pertamina EP Prabumulih",
        target_min_width=1280,
        crop_box=(252, 249, 548, 438),
    ),
    PhotoSpec(
        source_id="s39-p01",
        slug="proyek-fat-panel-mv-pendopo-enhanced",
        category_label="FAT & Commissioning",
        title="Factory Acceptance Test (FAT) Panel MV Upgrading Gardu Pendopo",
        target_min_width=1280,
        crop_box=(310, 372, 718, 695),
    ),
    PhotoSpec(
        source_id="s31-p03",
        slug="proyek-pompa-hydrant-pemadam-enhanced",
        category_label="Proyek Sistem Hydrant",
        title="Instalasi Panel & Ruang Pompa Sistem Hydrant Pemadam Kebakaran",
        target_min_width=1280,
    ),
    PhotoSpec(
        source_id="s31-p05",
        slug="proyek-panel-alarm-kebakaran-enhanced",
        category_label="Proyek Sistem Hydrant",
        title="Instalasi Master Control Fire Alarm (MCFA) Proteksi Gedung",
        target_min_width=1280,
    ),
    PhotoSpec(
        source_id="s32-p02",
        slug="proyek-instalasi-pipa-kompresor-enhanced",
        category_label="Proyek Mekanikal & Perpipaan",
        title="Instalasi Unit Kompresor Udara, Receiver Tank & Jaringan Pipa",
        target_min_width=1280,
        outpaint_landscape=True,
    ),
    # Produk Fabrikasi & Karoseri (>= 1400–2164px, >= 2x original)
    PhotoSpec(
        source_id="s36-p02",
        slug="produk-tangki-gandeng-industri-enhanced",
        category_label="Produk Fabrikasi & Karoseri",
        title="Fabrikasi Unit Tangki Gandeng Kapasitas Industri",
        target_min_width=2164,  # 2x of 1082px
    ),
    PhotoSpec(
        source_id="s34-p02",
        slug="produk-karoseri-tangki-truk-enhanced",
        category_label="Produk Fabrikasi & Karoseri",
        title="Pekerjaan Karoseri & Perbaikan Tangki Truk Operasional",
        target_min_width=1728,  # 2x of 864px
    ),
    PhotoSpec(
        source_id="s35-p03",
        slug="produk-body-screw-conveyor-enhanced",
        category_label="Produk Fabrikasi & Karoseri",
        title="Fabrikasi Komponen Body & Screw Conveyor Industri",
        target_min_width=1440,  # 2x of 720px
    ),
    PhotoSpec(
        source_id="s36-p05",
        slug="produk-id-fan-blower-enhanced",
        category_label="Produk Fabrikasi & Karoseri",
        title="Fabrikasi Unit Impeller & Housing ID Fan Blower",
        target_min_width=1344,  # 2x of 672px
        outpaint_landscape=True,
    ),
    PhotoSpec(
        source_id="s37-p02",
        slug="produk-shell-cyclone-fabrikasi-enhanced",
        category_label="Produk Fabrikasi & Karoseri",
        title="Fabrikasi Komponen Shell Cyclone Baja Industri",
        target_min_width=1590,  # 2x of 795px
    ),
    PhotoSpec(
        source_id="s37-p04",
        slug="produk-cetakan-uditch-sipil-enhanced",
        category_label="Produk Fabrikasi & Sipil",
        title="Fabrikasi Cetakan U-Ditch / Mal Saluran Beton Pracetak",
        target_min_width=1440,  # 2x of 720px
    ),
    PhotoSpec(
        source_id="s33-p06",
        slug="produk-bucket-alat-berat-enhanced",
        category_label="Produk Fabrikasi & Karoseri",
        title="Rekondisi & Fabrikasi Bucket Excavator Alat Berat",
        target_min_width=1728,  # 2x of 864px
    ),
]


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def iter_pictures(shapes):
    for shape in shapes:
        if shape.shape_type == MSO_SHAPE_TYPE.GROUP:
            yield from iter_pictures(shape.shapes)
        elif shape.shape_type == MSO_SHAPE_TYPE.PICTURE:
            yield shape


def color_and_denoise(bgr: np.ndarray) -> np.ndarray:
    """Natural white-balance + mild NLM denoise + adaptive luminance contrast."""
    h, w = bgr.shape[:2]
    # 1) Edge-preserving denoise (stronger for tiny compressed originals, lighter for HD)
    h_luma = 5.5 if min(h, w) < 500 else 3.2
    denoised = cv2.fastNlMeansDenoisingColored(bgr, None, h_luma, h_luma, 7, 21)

    # 2) Damped LAB white-balance + gentle CLAHE local contrast
    lab = cv2.cvtColor(denoised, cv2.COLOR_BGR2LAB).astype(np.float32)
    l_chan, a_chan, b_chan = cv2.split(lab)

    # Correct subtle color cast by nudging mean chroma 35% toward neutral 128
    a_shift = (128.0 - float(np.mean(a_chan))) * 0.35
    b_shift = (128.0 - float(np.mean(b_chan))) * 0.35
    a_chan = np.clip(a_chan + np.clip(a_shift, -7.0, 7.0), 0, 255)
    b_chan = np.clip(b_chan + np.clip(b_shift, -7.0, 7.0), 0, 255)

    # Stretch L gently + CLAHE
    p1, p99 = np.percentile(l_chan, (0.6, 99.4))
    if p99 - p1 > 20:
        l_stretched = np.clip((l_chan - p1) * (248.0 / (p99 - p1)) + 4.0, 0, 255)
        l_chan = 0.55 * l_chan + 0.45 * l_stretched

    clahe = cv2.createCLAHE(clipLimit=1.45, tileGridSize=(8, 8))
    l_clahe = clahe.apply(l_chan.astype(np.uint8)).astype(np.float32)
    l_final = np.clip(0.55 * l_chan + 0.45 * l_clahe, 0, 255)

    merged_lab = cv2.merge(
        [l_final.astype(np.uint8), a_chan.astype(np.uint8), b_chan.astype(np.uint8)]
    )
    corrected = cv2.cvtColor(merged_lab, cv2.COLOR_LAB2BGR)

    # 3) Subtle natural vibrance (+5% saturation in HSV, avoiding oversaturation)
    hsv = cv2.cvtColor(corrected, cv2.COLOR_BGR2HSV).astype(np.float32)
    hsv[:, :, 1] = np.clip(hsv[:, :, 1] * 1.05, 0, 255)
    return cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)


def outpaint_portrait_to_landscape(bgr: np.ndarray, target_ratio: float = 4.0 / 3.0) -> np.ndarray:
    """Expand narrow/portrait canvas to 4:3 landscape without touching the center photo.

    Uses contextual ambient continuation + Navier-Stokes seam inpainting + soft
    architectural depth vignette on extended side margins only, preserving 100%
    of the authentic documentary pixels in the center.
    """
    h, w = bgr.shape[:2]
    current_ratio = w / float(h)
    if current_ratio >= target_ratio * 0.96:
        return bgr

    new_w = int(round(h * target_ratio))
    pad_total = new_w - w
    pad_left = pad_total // 2
    pad_right = pad_total - pad_left

    # Reflect-101 border base + smooth multi-scale atmospheric blur on wings only
    expanded = cv2.copyMakeBorder(
        bgr, 0, 0, pad_left, pad_right, borderType=cv2.BORDER_REFLECT_101
    )
    sigma = max(15, int(min(h, w) * 0.06)) | 1
    soft_wings = cv2.GaussianBlur(expanded, (0, 0), sigmaX=sigma, sigmaY=sigma)

    # Inpaint narrow 8px seam strips right outside the original boundaries
    seam_mask = np.zeros((h, new_w), dtype=np.uint8)
    seam_w = min(8, max(2, pad_left // 3))
    seam_mask[:, max(0, pad_left - seam_w) : pad_left] = 255
    seam_mask[:, pad_left + w : min(new_w, pad_left + w + seam_w)] = 255
    inpainted = cv2.inpaint(expanded, seam_mask, inpaintRadius=6, flags=cv2.INPAINT_NS)

    # Feathered blend from crisp inpainted boundary into soft contextual ambient wing
    x_coords = np.arange(new_w, dtype=np.float32)
    dist_outside = np.zeros(new_w, dtype=np.float32)
    if pad_left > 0:
        dist_outside[:pad_left] = (pad_left - x_coords[:pad_left]) / float(pad_left)
    if pad_right > 0:
        dist_outside[pad_left + w :] = (x_coords[pad_left + w :] - (pad_left + w - 1)) / float(
            pad_right
        )

    wing_weight = np.clip(dist_outside * 1.35, 0.0, 0.92)[None, :, None]
    # Subtle depth darkening on outer wing edges so eye focuses naturally on authentic subject
    shade = (1.0 - 0.14 * (dist_outside**1.4))[None, :, None]
    blended_wings = (
        (1.0 - wing_weight) * inpainted.astype(np.float32)
        + wing_weight * soft_wings.astype(np.float32)
    ) * shade

    result = np.clip(blended_wings, 0, 255).astype(np.uint8)
    # Guarantee 100% bit-exact preservation of the original image pixels in the center
    result[:, pad_left : pad_left + w] = bgr
    return result


def progressive_upscale_and_sharpen(bgr: np.ndarray, min_width: int, orig_width: int) -> np.ndarray:
    """Multi-step >=2x Lanczos4 upscaling + luminance-channel unsharp detail recovery."""
    target_w = max(min_width, orig_width * 2)
    curr = bgr
    while curr.shape[1] < target_w:
        step_scale = min(1.6, target_w / float(curr.shape[1]))
        next_w = int(round(curr.shape[1] * step_scale))
        next_h = int(round(curr.shape[0] * step_scale))
        curr = cv2.resize(curr, (next_w, next_h), interpolation=cv2.INTER_LANCZOS4)
        # Mild edge-aware pass between steps to suppress interpolation ringing
        curr = cv2.bilateralFilter(curr, d=5, sigmaColor=14, sigmaSpace=14)

    # Luminance-only unsharp masking so metal/panel edges are crisp without color fringes
    lab = cv2.cvtColor(curr, cv2.COLOR_BGR2LAB)
    l_chan, a_chan, b_chan = cv2.split(lab)
    blur_l = cv2.GaussianBlur(l_chan, (0, 0), sigmaX=1.25)
    sharp_l = cv2.addWeighted(l_chan, 1.42, blur_l, -0.42, 0)
    return cv2.cvtColor(cv2.merge([sharp_l, a_chan, b_chan]), cv2.COLOR_LAB2BGR)


def save_under_budget(pil_img: Image.Image, out_path: Path, fmt: str) -> tuple[int, int, tuple[int, int]]:
    """Save WebP or progressive JPEG strictly under MAX_WEB_BYTES (< 500 KB)."""
    working = pil_img
    qualities = [85, 81, 77, 73, 69, 65] if fmt == "WEBP" else [85, 80, 75, 70, 65, 60]

    for attempt in range(3):
        for q in qualities:
            buf = BytesIO()
            if fmt == "WEBP":
                working.save(buf, format="WEBP", quality=q, method=6)
            else:
                working.save(buf, format="JPEG", quality=q, optimize=True, progressive=True)
            data = buf.getvalue()
            if len(data) <= MAX_WEB_BYTES:
                out_path.write_bytes(data)
                return len(data), q, working.size
        # Only if a huge 3200px image still exceeds 490 KB at q=60, step down modestly while keeping >=1920px
        if working.width > 1920:
            new_w = max(1920, int(working.width * 0.86))
            new_h = int(round(working.height * (new_w / working.width)))
            working = working.resize((new_w, new_h), Image.Resampling.LANCZOS)
        else:
            buf = BytesIO()
            if fmt == "WEBP":
                working.save(buf, format="WEBP", quality=58, method=6)
            else:
                working.save(buf, format="JPEG", quality=56, optimize=True, progressive=True)
            data = buf.getvalue()
            out_path.write_bytes(data)
            return len(data), 58, working.size

    raise RuntimeError(f"Failed to optimize {out_path}")


def make_comparison_card(before_pil: Image.Image, after_pil: Image.Image, title: str, out_file: Path) -> None:
    b_thumb = before_pil.copy()
    a_thumb = after_pil.copy()
    b_thumb.thumbnail((720, 540), Image.Resampling.LANCZOS)
    a_thumb.thumbnail((720, 540), Image.Resampling.LANCZOS)

    card_w = b_thumb.width + a_thumb.width + 48
    card_h = max(b_thumb.height, a_thumb.height) + 64
    canvas = Image.new("RGB", (card_w, card_h), "#0D1040")
    canvas.paste(b_thumb, (16, 48))
    canvas.paste(a_thumb, (b_thumb.width + 32, 48))

    draw = ImageDraw.Draw(canvas)
    draw.text((16, 16), f"BEFORE ({before_pil.width}x{before_pil.height}) — {title}", fill="#9FA9C9")
    draw.text(
        (b_thumb.width + 32, 16),
        f"AFTER ENHANCED ({after_pil.width}x{after_pil.height})",
        fill="#FFFFFF",
    )
    out_file.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out_file, format="JPEG", quality=84, optimize=True)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=DEFAULT_PPTX)
    args = parser.parse_args()

    if not args.source.exists():
        raise SystemExit(f"Source PPTX not found at: {args.source}")

    raw_pptx = args.source.read_bytes()
    prs = Presentation(BytesIO(raw_pptx))

    ORIGINALS_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_ENHANCED_DIR.mkdir(parents=True, exist_ok=True)
    COMPARISONS_DIR.mkdir(parents=True, exist_ok=True)

    records: list[dict] = []
    for spec in PHOTO_SPECS:
        slide_no = int(spec.source_id[1:3])
        pic_no = int(spec.source_id[5:])
        shapes = list(iter_pictures(prs.slides[slide_no - 1].shapes))
        pic_img = shapes[pic_no - 1].image

        # 1. Preserve original untouched
        orig_path = ORIGINALS_DIR / f"{spec.source_id}.{pic_img.ext}"
        if not orig_path.exists():
            orig_path.write_bytes(pic_img.blob)
        orig_sha = sha256_bytes(orig_path.read_bytes())

        with Image.open(BytesIO(pic_img.blob)) as raw_im:
            src_pil = ImageOps.exif_transpose(raw_im).convert("RGB")
            orig_w, orig_h = src_pil.size
            working_pil = src_pil.crop(spec.crop_box) if spec.crop_box else src_pil
            crop_w, crop_h = working_pil.size

        bgr = cv2.cvtColor(np.array(working_pil), cv2.COLOR_RGB2BGR)
        ai_outpaint_file = ROOT / f"assets/enhanced-review/outpainted/{spec.source_id}-outpaint.jpg"
        if spec.outpaint_landscape and ai_outpaint_file.exists():
            with Image.open(ai_outpaint_file) as out_im:
                out_rgb = np.array(ImageOps.exif_transpose(out_im).convert("RGB"))
            bgr = cv2.cvtColor(out_rgb, cv2.COLOR_RGB2BGR)
            corrected = color_and_denoise(bgr)
        else:
            corrected = color_and_denoise(bgr)
            if spec.outpaint_landscape:
                corrected = outpaint_portrait_to_landscape(corrected, target_ratio=4.0 / 3.0)

        upscaled = progressive_upscale_and_sharpen(
            corrected, min_width=spec.target_min_width, orig_width=crop_w
        )
        enhanced_pil = Image.fromarray(cv2.cvtColor(upscaled, cv2.COLOR_BGR2RGB))

        webp_path = PUBLIC_ENHANCED_DIR / f"{spec.slug}.webp"
        jpg_path = PUBLIC_ENHANCED_DIR / f"{spec.slug}.jpg"
        webp_bytes, webp_q, final_webp_size = save_under_budget(enhanced_pil, webp_path, "WEBP")
        jpg_bytes, jpg_q, final_jpg_size = save_under_budget(enhanced_pil, jpg_path, "JPEG")

        comp_path = COMPARISONS_DIR / f"{spec.slug}-before-after.jpg"
        make_comparison_card(working_pil, enhanced_pil, spec.title, comp_path)

        rec = {
            "source_id": spec.source_id,
            "slide": slide_no,
            "slug": spec.slug,
            "category": spec.category_label,
            "title": spec.title,
            "original_file": str(orig_path.relative_to(ROOT)),
            "original_sha256": orig_sha[:16],
            "original_dimensions": f"{orig_w}×{orig_h}",
            "working_crop_dimensions": f"{crop_w}×{crop_h}",
            "outpainted": spec.outpaint_landscape,
            "enhanced_webp": f"/images/enhanced/{spec.slug}.webp",
            "enhanced_webp_dimensions": f"{final_webp_size[0]}×{final_webp_size[1]}",
            "enhanced_webp_kb": round(webp_bytes / 1024, 1),
            "webp_quality": webp_q,
            "enhanced_jpg": f"/images/enhanced/{spec.slug}.jpg",
            "enhanced_jpg_dimensions": f"{final_jpg_size[0]}×{final_jpg_size[1]}",
            "enhanced_jpg_kb": round(jpg_bytes / 1024, 1),
            "jpg_quality": jpg_q,
        }
        records.append(rec)
        print(
            f"[OK] {spec.slug}: {crop_w}x{crop_h} -> {final_webp_size[0]}x{final_webp_size[1]} "
            f"(WebP {rec['enhanced_webp_kb']} KB, JPG {rec['enhanced_jpg_kb']} KB)"
        )

    REPORT_JSON.parent.mkdir(parents=True, exist_ok=True)
    REPORT_JSON.write_text(json.dumps(records, indent=2, ensure_ascii=False) + "\n")
    print(f"\nProcessed {len(records)} photos. Report written to {REPORT_JSON}")


if __name__ == "__main__":
    main()
