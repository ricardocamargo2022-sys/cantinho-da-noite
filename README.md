# Coleção Cantinho da Noite — Landing Page

Landing page em **Next.js (App Router) + Tailwind CSS v4**, publicada na Vercel.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Imagens

Os arquivos em `public/imgs/` ainda são **SVGs placeholder** com o texto alternativo de cada imagem.
Para trocar pelas imagens reais, substitua cada arquivo mantendo o nome e ajuste a extensão em `app/page.js`.

| Arquivo | Uso |
|---|---|
| `kit-completo.webp` (mockup real, 900×900) | Hero, seção oferta e cards dos dois kits |
| `modelo1.webp` … `modelo8.webp` (fotos reais, 640×640) | Esteira "Veja os modelos" |
| `pessoa1.webp` … `pessoa7.webp` (fotos reais, 640×640) | Esteira "A experiência de quem já fez" |
| `bonus1.webp` … `bonus4.webp` (capas reais, 600×848) | Capas dos bônus |
| `garantia-15-dias.webp` (selo real, fundo transparente) | Selo de garantia |

## Links de checkout

Definidos no topo de `app/page.js` (`CHECKOUT_BASICO` e `CHECKOUT_COMPLETO`).
Checkouts na Cakto: produto "Jardim em Crochê — Cantinho da Noite" (Kit Completo `qiny6gf`, Kit Básico `sceykke`).

## Deploy

```bash
vercel --prod
```
