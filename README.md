# Dra. Paula Cruz & Dr. Leonardo Félix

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

- **Profissionais** (`doctors`): nome, CRO, WhatsApp (só números, com 55 + DDD) e Instagram de cada um.
  WhatsApp vazio aparece como "a informar".
- **Consultório** (`contact`): endereço, mapa e horários.
- **CRO**: obrigatório em divulgação odontológica.
- **Tratamentos**: nome e descrição de cada card. A imagem do dente (`public/img/dente.webp`) é uma
  renderização do dente 3D do topo.

## Fotos e marca

`public/img` é gerado por `scripts/process-images.py` (`npm run images`, requer Python + Pillow) a partir de `Img/`,
que **não vai para o GitHub**: fotos `Referencia 1-3.jpeg`, logos em `PNG transparente/` e o manual de identidade.
Cores e fontes (Marcellus e Montserrat) seguem o manual.

## Arcada do convite

São duas imagens (`public/img/arcada-superior.webp` e `arcada-inferior.webp`) animadas por CSS, renderizadas do scan
`Img/scene.gltf` + `scene.bin`:

```bash
npm run dev                          # em outro terminal
node scripts/render-arch/render.mjs
```

**Origem do scan:** ["Oclusão normal"](https://sketchfab.com/3d-models/oclusao-normal-516ccbc7ea1840f7bc89dd63ec263654),
de Ricardo Armini Caldas, publicado como CC BY-NC-SA 4.0. O autor autorizou o uso no site da clínica, sem crédito
na página (informado em 23/12/2026). Vale guardar essa autorização por escrito.

## Dente 3D do topo

É descrito em código (`src/three/toothSDF.ts`) e **pré-gerado** em `public/models/dente.bin`.
Depois de ajustar proporções ou raízes, rode `npm run tooth`.

## SEO

Ao definir o domínio, adicionar `canonical` e `og:url` em `index.html`.
