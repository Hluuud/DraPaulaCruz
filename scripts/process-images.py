"""Recorta e otimiza as fotos de referência para o site (placeholder até as fotos definitivas).
Uso: python scripts/process-images.py
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "Img"
OUT = ROOT / "public" / "img"
OUT.mkdir(parents=True, exist_ok=True)

def save(img: Image.Image, name: str, widths):
    for w in widths:
        h = round(img.height * w / img.width)
        r = img.resize((w, h), Image.LANCZOS) if w < img.width else img
        r.save(OUT / f"{name}-{w}.webp", "WEBP", quality=82, method=6)
        r.convert("RGB").save(OUT / f"{name}-{w}.jpg", "JPEG", quality=84, optimize=True, progressive=True)
    print(name, img.size)

# Retrato P&B (Referencia 1): remove a marca no canto inferior.
r1 = Image.open(SRC / "Referencia 1.jpeg").convert("RGB")
w, h = r1.size
save(r1.crop((0, 0, w, h - 150)), "paula-retrato", [480, 731])

# Retrato de blazer branco (painel esquerdo da Referencia 2).
r2 = Image.open(SRC / "Referencia 2.jpeg").convert("RGB")
save(r2.crop((14, 14, 398, 790)), "paula-blazer", [384])
