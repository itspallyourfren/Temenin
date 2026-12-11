"""
Converts flat 2-color Nano Banana tarot illustrations (black ink + turquoise accent on white)
into crisp theme-aware 2-layer inline SVG path data in src/components/illustrations/cardPaths.ts.
Zero runtime image loading, dynamic CSS var(--border-ink) & var(--card-accent) coloring!
"""
import json
import os
import numpy as np
from PIL import Image
from skimage import measure

ART_DIR = r"d:\Temenin\assets\art"
OUT_TS = r"d:\Temenin\src\components\illustrations\cardPaths.ts"

CARDS = [
    ("spill_or_thrill", "card_01_spill.png"),
    ("gun_to_your_head", "card_02_gun.png"),
    ("talkative", "card_03_talkative.png"),
    ("quest_me", "card_04_quest.png"),
    ("undercover", "card_05_undercover.png"),
    ("werewolf", "card_06_werewolf.png"),
    ("charades", "card_07_charades.png"),
]

GRID_SIZE = 240  # Clean vector coordinate space 0..240


def mask_to_svg_path(mask: np.ndarray, tolerance: float = 1.15) -> str:
    # Pad by 1 pixel so shapes touching edges close cleanly
    padded = np.pad(mask.astype(np.float32), 1, mode="constant", constant_values=0)
    contours = measure.find_contours(padded, 0.5)
    parts: list[str] = []
    for contour in contours:
        if len(contour) < 6:
            continue
        approx = measure.approximate_polygon(contour, tolerance=tolerance)
        if len(approx) < 4:
            continue
        # Remove padding offset and clamp
        pts = [(round(float(x - 1), 1), round(float(y - 1), 1)) for y, x in approx]
        # Skip tiny speckle contours
        xs = [p[0] for p in pts]
        ys = [p[1] for p in pts]
        if (max(xs) - min(xs)) < 2.5 and (max(ys) - min(ys)) < 2.5:
            continue
        cmd = [f"M{pts[0][0]},{pts[0][1]}"]
        for x, y in pts[1:]:
            cmd.append(f"L{x},{y}")
        cmd.append("Z")
        parts.append("".join(cmd))
    return " ".join(parts)


def trace_image(img_path: str) -> dict[str, str]:
    img = Image.open(img_path).convert("RGB")
    img = img.resize((GRID_SIZE, GRID_SIZE), Image.Resampling.LANCZOS)
    arr = np.asarray(img, dtype=np.float32)

    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    # Chroma / saturation proxy: turquoise has g & b significantly higher than r
    max_c = np.maximum(np.maximum(r, g), b)
    min_c = np.minimum(np.minimum(r, g), b)
    chroma = max_c - min_c

    # Background: near-white (high lum, low chroma)
    # Ink: dark neutral (low lum, low chroma)
    # Accent: colorful pixels (chroma > 28 and not near-black)
    accent_mask = (chroma > 28) & (lum > 45) & (lum < 240)
    ink_mask = (lum < 115) & (~accent_mask)

    ink_path = mask_to_svg_path(ink_mask, tolerance=1.1)
    accent_path = mask_to_svg_path(accent_mask, tolerance=1.15)
    return {"ink": ink_path, "accent": accent_path}


def main() -> None:
    os.makedirs(os.path.dirname(OUT_TS), exist_ok=True)
    result = {}
    for game_id, fname in CARDS:
        fpath = os.path.join(ART_DIR, fname)
        if not os.path.exists(fpath):
            raise FileNotFoundError(f"Missing generated artwork: {fpath}")
        result[game_id] = trace_image(fpath)
        print(
            f"Traced {game_id}: ink={len(result[game_id]['ink'])} chars, accent={len(result[game_id]['accent'])} chars"
        )

    ts_content = (
        "// Auto-generated from Nano Banana artworks in assets/art/ via scripts/vectorize_cards.py\n"
        "// 2-layer theme-aware inline SVG paths (viewBox 0 0 240 240, fillRule='evenodd')\n"
        "export interface VectorCardArt {\n"
        "  ink: string;\n"
        "  accent: string;\n"
        "}\n\n"
        f"export const VECTOR_CARD_ART: Record<string, VectorCardArt> = {json.dumps(result, indent=2)};\n"
    )
    with open(OUT_TS, "w", encoding="utf-8") as f:
        f.write(ts_content)
    print(f"Wrote {OUT_TS} ({os.path.getsize(OUT_TS) / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
