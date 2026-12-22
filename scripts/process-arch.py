"""Converte a arcada dentária (scan .obj, ~23 MB) em um arquivo leve para a web.

Uso (precisa de: numpy trimesh scipy networkx fast-simplification):
    python scripts/process-arch.py "Img/Inferior - cuspides.obj" public/models/arcada.bin

Etapas: orienta (y para cima, incisivos para a câmera), recorta a base de gesso,
suaviza o ruído do scan, simplifica e grava em formato binário quantizado.

Formato do .bin (little endian):
  header 48 bytes: magic 'ARCH' | nVerts u32 | nIdx u32 | bbox min f32[3] | bbox size f32[3] | reservado
  posições  Int16[nVerts*3]  (normalizadas: -32767..32767 sobre a caixa)   + padding p/ 4 bytes
  normais   Int8 [nVerts*3]  (-127..127)                                    + padding
  cores     Uint8[nVerts*3]  (0 = dente, 255 = gengiva, no canal R; G e B livres)  + padding
  índices   Uint16[nIdx]
"""
import struct
import sys
from pathlib import Path

import fast_simplification as fs
import numpy as np
import trimesh

src = Path(sys.argv[1])
dst = Path(sys.argv[2])
TARGET_FACES = int(sys.argv[3]) if len(sys.argv) > 3 else 42000
CUT_Z = float(sys.argv[4]) if len(sys.argv) > 4 else -1.5  # altura do recorte, em mm do scan

m = trimesh.load(src, process=False, force="mesh")
v = np.asarray(m.vertices, dtype=np.float64)
f = np.asarray(m.faces)

# Rotação própria: (x, y, z) -> (-x, z, y). Altura vira Y; incisivos (y alto) viram +Z.
v = np.column_stack([-v[:, 0], v[:, 2], v[:, 1]])
f = f[:, [0, 2, 1]] if np.linalg.det(np.array([[-1, 0, 0], [0, 0, 1], [0, 1, 0]])) < 0 else f

mesh = trimesh.Trimesh(v, f, process=True)
mesh.remove_unreferenced_vertices()

# Recorte: tira a base de gesso e deixa dentes + faixa de gengiva.
mesh = trimesh.intersections.slice_mesh_plane(mesh, plane_normal=[0, 1, 0], plane_origin=[0, CUT_Z, 0], cap=False)

# Mantém só o maior pedaço conectado (descarta ilhas soltas do recorte).
parts = mesh.split(only_watertight=False)
mesh = max(parts, key=lambda p: len(p.faces))

# Suaviza o ruído do scan sem encolher a peça (Taubin) e simplifica.
trimesh.smoothing.filter_taubin(mesh, lamb=0.5, nu=-0.53, iterations=12)
verts, faces = fs.simplify(
    mesh.vertices.astype(np.float32), mesh.faces.astype(np.int32), target_count=TARGET_FACES, agg=6
)
mesh = trimesh.Trimesh(verts, faces, process=True)
trimesh.smoothing.filter_taubin(mesh, lamb=0.5, nu=-0.53, iterations=6)

# Centraliza e escala: largura total = 3 unidades.
b = mesh.bounds
center = np.array([(b[0][0] + b[1][0]) / 2, b[0][1], (b[0][2] + b[1][2]) / 2])
scale = 3.0 / (b[1][0] - b[0][0])
mesh.vertices = (mesh.vertices - center) * scale

vn = mesh.vertex_normals.astype(np.float64)
pos = mesh.vertices.astype(np.float64)
bmin = pos.min(axis=0)
size = pos.max(axis=0) - bmin

# Cor por altura: gengiva (R=255) abaixo da linha da coroa, dente (R=0) acima, com transição suave.
y = pos[:, 1]
ymax = y.max()
gum = np.clip((ymax * 0.5 - y) / (ymax * 0.22), 0, 1)
gum = gum * gum * (3 - 2 * gum)

q_pos = np.round((pos - bmin) / size * 65534 - 32767).astype(np.int16)
q_nrm = np.round(np.clip(vn, -1, 1) * 127).astype(np.int8)
q_col = np.column_stack([np.round(gum * 255), np.zeros(len(pos)), np.zeros(len(pos))]).astype(np.uint8)
idx = mesh.faces.astype(np.uint16).ravel()
assert len(pos) < 65535, "muitos vértices para Uint16"


def pad4(b: bytes) -> bytes:
    return b + b"\0" * (-len(b) % 4)


dst.parent.mkdir(parents=True, exist_ok=True)
with open(dst, "wb") as out:
    out.write(b"ARCH" + struct.pack("<II", len(pos), len(idx)) + struct.pack("<3f", *bmin) + struct.pack("<3f", *size))
    out.write(b"\0" * (48 - out.tell()))
    out.write(pad4(q_pos.tobytes()))
    out.write(pad4(q_nrm.tobytes()))
    out.write(pad4(q_col.tobytes()))
    out.write(idx.tobytes())

print(f"{len(pos)} vértices, {len(idx) // 3} triângulos, {dst.stat().st_size / 1024:.0f} KB")
print("caixa final:", np.round(size, 3).tolist())
