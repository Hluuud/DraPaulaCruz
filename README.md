# Dra. Paula Cruz & Dr. Leonardo Felix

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

## Imagens

As imagens de `public/img` são geradas com `npm run images` (requer Python + Pillow).
Cores e fontes: Marcellus e Montserrat.

A arcada do convite são duas imagens animadas por CSS, geradas com `node scripts/render-arch/render.mjs`
(com `npm run dev` rodando em outro terminal).

## Dente 3D do topo

É descrito em código (`src/three/toothSDF.ts`) e **pré-gerado** em `public/models/dente.bin`.
Depois de ajustar proporções ou raízes, rode `npm run tooth`.

## SEO

Ao definir o domínio, adicionar `canonical` e `og:url` em `index.html`.
