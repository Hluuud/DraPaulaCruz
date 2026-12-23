"""Recorta e otimiza fotos e logos da clínica para o site.
Os originais ficam em assets/ (fora do Git). Uso: python scripts/process-images.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets"
LOGOS = SRC / "logos"
PHOTOS = SRC / "fotos"
OUT = ROOT / "public" / "img"
OUT.mkdir(parents=True, exist_ok=True)


def photo(file: str, box, name: str, widths):
    img = ImageOps.exif_transpose(Image.open(PHOTOS / file)).convert("RGB").crop(box)
    for w in widths:
        h = round(img.height * w / img.width)
        img.resize((w, h), Image.LANCZOS).save(OUT / f"{name}-{w}.webp", "WEBP", quality=82, method=6)
        print(f"{name}-{w}.webp {w}x{h}")


def logo(file: str, name: str, width: int):
    img = Image.open(LOGOS / file).convert("RGBA")
    img = img.crop(img.getchannel("A").getbbox())
    h = round(img.height * width / img.width)
    img.resize((width, h), Image.LANCZOS).save(OUT / f"{name}.webp", "WEBP", quality=92, method=6)
    print(f"{name}.webp {width}x{h}")


def favicon():
    """Monograma branco sobre círculo dourado (perfil do manual da marca)."""
    size = 512
    base = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ImageDraw.Draw(base).ellipse((0, 0, size - 1, size - 1), fill="#9C7A38")
    mark = Image.open(LOGOS / "monograma-branco.png").convert("RGBA")
    mark = mark.crop(mark.getchannel("A").getbbox())
    mark.thumbnail((size, round(size * 0.8)), Image.LANCZOS)
    base.alpha_composite(mark, ((size - mark.width) // 2, (size - mark.height) // 2))
    base.resize((180, 180), Image.LANCZOS).save(ROOT / "public" / "favicon.png", optimize=True)
    print("favicon.png 180x180")


# "Sobre": os dois de jaleco.
photo("Referencia 2.jpeg", (0, 40, 1068, 1501), "clinica-jaleco", [480, 900])
# Foto sobreposta: os dois no sofá.
photo("Referencia 1.jpeg", (160, 60, 1450, 920), "clinica-sofa", [480, 900])
# Seção de diferenciais: corpo inteiro.
photo("Referencia 3.jpeg", (150, 170, 920, 1520), "clinica-inteiro", [480, 700])
# Imagem de compartilhamento (WhatsApp, redes).
photo("Referencia 1.jpeg", (0, 40, 1600, 880), "clinica-capa", [1200])

logo("monograma-dourado-solido.png", "monograma", 160)
logo("centralizado-claro.png", "logo-claro", 1400)
favicon()
