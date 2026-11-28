#!/usr/bin/env python3
"""Conservative photo enhancement, strictly gated by explicit publication review.

Default output is ignored, review-only `assets/enhanced-review/`. Never guess
rights or match a photo to a specific contract. Approved items can optionally
be copied to `public/images/approved-work/` via --publish after a second review.
Original embedded bytes are always saved separately, never overwritten.
"""

from __future__ import annotations

import argparse
import hashlib
import json
from io import BytesIO
from pathlib import Path
from shutil import copy2

from PIL import Image, ImageDraw, ImageEnhance, ImageOps
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_MANIFEST = ROOT / "scripts/photo-candidates-2026.json"
DEFAULT_PPTX = ROOT / "assets/private-source/bsm-profile-source-2026.pptx"
ORIGINALS = ROOT / "assets/private-source/originals"
REVIEW = ROOT / "assets/enhanced-review"
PUBLIC = ROOT / "public/images/approved-work"


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def pictures(shapes):
    """The inventory numbers picture objects in depth-first order, incl. groups."""
    for shape in shapes:
        if shape.shape_type == MSO_SHAPE_TYPE.GROUP:
            yield from pictures(shape.shapes)
        elif shape.shape_type == MSO_SHAPE_TYPE.PICTURE:
            yield shape


def approved(entry: dict) -> bool:
    return (
        entry.get("approved_for_web") is True
        and entry.get("location_verified") is True
        and entry.get("visual_review_passed") is True
        and isinstance(entry.get("permission_ref"), str)
        and len(entry["permission_ref"].strip()) >= 8
    )


def process(presentation, entry: dict, publish: bool) -> dict:
    item_id = entry["id"]
    slide_number = int(item_id[1:3])
    picture_number = int(item_id[5:])
    shapes = list(pictures(presentation.slides[slide_number - 1].shapes))
    image = shapes[picture_number - 1].image
    originals_dir = ORIGINALS
    originals_dir.mkdir(parents=True, exist_ok=True)
    original_file = originals_dir / f"{item_id}.{image.ext}"
    original_file.write_bytes(image.blob)
    assert sha256(original_file.read_bytes()) == sha256(image.blob)

    with Image.open(BytesIO(image.blob)) as source:
        base = ImageOps.exif_transpose(source).convert("RGB")
        # Slight tonal correction only; no super-resolution or generated pixels.
        enhanced = ImageOps.autocontrast(base, cutoff=0.4, preserve_tone=True)
        enhanced = ImageEnhance.Contrast(enhanced).enhance(1.035)
        enhanced = ImageEnhance.Color(enhanced).enhance(1.035)
        enhanced = ImageEnhance.Sharpness(enhanced).enhance(1.08)
        enhanced.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
        review_dir = REVIEW / item_id
        review_dir.mkdir(parents=True, exist_ok=True)
        jpg = review_dir / f"{item_id}-enhanced.jpg"
        webp = review_dir / f"{item_id}-enhanced.webp"
        enhanced.save(jpg, "JPEG", quality=87, optimize=True, progressive=True)
        enhanced.save(webp, "WEBP", quality=83, method=6)

        # Human-readable comparison stays offline with the review set.
        before = base.copy()
        before.thumbnail((760, 760), Image.Resampling.LANCZOS)
        after = enhanced.copy()
        after.thumbnail((760, 760), Image.Resampling.LANCZOS)
        canvas = Image.new("RGB", (max(before.width, after.width) * 2 + 40, max(before.height, after.height) + 55), "#FAF9F5")
        canvas.paste(before, (10, 34))
        canvas.paste(after, (before.width + 30, 34))
        draw = ImageDraw.Draw(canvas)
        draw.text((10, 10), "ASLI / ORIGINAL", fill="#0D1040")
        draw.text((before.width + 30, 10), "ENHANCED / REVIEW ONLY", fill="#0D1040")
        canvas.save(review_dir / f"{item_id}-before-after.jpg", "JPEG", quality=84, optimize=True)

        report = {
            "id": item_id,
            "category": entry["category"],
            "source_slide": slide_number,
            "permission_ref": entry["permission_ref"],
            "original": str(original_file.relative_to(ROOT)),
            "original_sha256": sha256(image.blob),
            "original_dimensions": list(base.size),
            "enhanced_dimensions": list(enhanced.size),
            "webp": str(webp.relative_to(ROOT)),
            "webp_bytes": webp.stat().st_size,
            "jpg": str(jpg.relative_to(ROOT)),
            "jpg_bytes": jpg.stat().st_size,
            "comparison": str((review_dir / f"{item_id}-before-after.jpg").relative_to(ROOT)),
            "method": "exif_transpose; autocontrast 0.4%; contrast 1.035; color 1.035; sharpness 1.08; downscale only to 1600px",
            "published": False,
        }
        if publish:
            if entry.get("publication_approved") is not True:
                raise ValueError(f"{item_id} cannot publish: publication_approved must be true after final review")
            PUBLIC.mkdir(parents=True, exist_ok=True)
            copy2(jpg, PUBLIC / jpg.name)
            copy2(webp, PUBLIC / webp.name)
            report["published"] = True
        return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=DEFAULT_PPTX)
    parser.add_argument("--manifest", type=Path, default=DEFAULT_MANIFEST)
    parser.add_argument("--publish", action="store_true", help="Copy already-approved variants into public/ after final review")
    args = parser.parse_args()
    manifest = json.loads(args.manifest.read_text())
    entries = manifest["candidates"]
    ready = [e for e in entries if approved(e)]
    blocked = [e["id"] for e in entries if not approved(e)]
    print(f"Approved for enhancement: {len(ready)}; blocked pending evidence: {', '.join(blocked) or 'none'}")
    # This check is intentional BEFORE reading/processing source photos.
    if not ready:
        if args.publish:
            raise SystemExit("No photo may be published without explicit permission and review.")
        return
    if args.publish and any(e.get("publication_approved") is not True for e in ready):
        raise SystemExit("Publication blocked: each approved candidate also needs publication_approved=true.")
    raw = args.source.read_bytes()
    if sha256(raw) != manifest["source_sha256"]:
        raise SystemExit("PPTX checksum mismatch; re-inventory the source before processing.")
    presentation = Presentation(BytesIO(raw))
    results = [process(presentation, entry, args.publish) for entry in ready]
    REVIEW.mkdir(parents=True, exist_ok=True)
    (REVIEW / "before-after.json").write_text(json.dumps(results, indent=2, ensure_ascii=False) + "\n")
    print(f"Review-only before/after report: {REVIEW / 'before-after.json'}")


if __name__ == "__main__":
    main()
