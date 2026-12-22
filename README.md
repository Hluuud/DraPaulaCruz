# Dra. Paula Cruz | Odontologia

Site institucional em React + Vite, com elemento 3D (Three.js / React Three Fiber).

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/ para publicar
npm run preview  # testa o build
```

## Editar conteúdo

Tudo fica em `src/content/site.ts`:

- **Contato**: WhatsApp (só números, com 55 + DDD), Instagram, endereço, horários.
  Enquanto vazios, aparecem como "a informar" e os botões levam à seção de contato.
- **CRO**: obrigatório em divulgação odontológica. Preenchido, aparece no Sobre e no rodapé.
- **Tratamentos**: lista inicial sugerida. Mantenha só o que a Dra. oferece; `shape` escolhe a ilustração
  (`pearl`, `drop`, `pebble`, `shell`, `arch`, `leaf`).

## Fotos

As fotos em `public/img` são provisórias, recortadas de `Img/` por `scripts/process-images.py`
(`npm run images`, requer Python + Pillow). Para trocar: coloque as fotos novas em `Img/`,
ajuste nomes e recortes no script e rode de novo.

## Modelo 3D da arcada

`public/models/arcada.bin` (≈500 KB) vem do scan `Img/Inferior - cuspides.obj` (23 MB), reduzido por
`scripts/process-arch.py`. Para trocar o modelo, rode (precisa de `numpy trimesh scipy networkx shapely
fast-simplification`):

```bash
python scripts/process-arch.py "Img/NOVO.obj" public/models/arcada.bin
```

O dente do topo é descrito em código (`src/three/toothSDF.ts`) e **pré-gerado** em `public/models/dente.bin`,
para abrir rápido no navegador. Depois de ajustar proporções ou raízes, rode `npm run tooth` para regerar o arquivo.

## SEO

Ao definir o domínio, adicionar `canonical` e `og:url` em `index.html`.
