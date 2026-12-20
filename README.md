# Suswin Palaniswamy, portfolio

Source for [suswin-portfolio.netlify.app](https://suswin-portfolio.netlify.app/). A static site built with React, Vite and Tailwind CSS. There is no backend.

## Run it

```bash
npm install
npm run dev      # local preview
npm run build    # output in dist/
```

## Edit it

- All page text is in `src/data/portfolio.js`.
- Konvo screenshots are in `public/konvo/`.
- The downloadable resume is `public/docs/Suswin's_Resume.pdf`. Its source is `resume/resume.html`: open it in Chrome or Edge and print to PDF with headers and footers turned off.
- The link preview image is `public/og-preview.png`, made from `resume/og-card.html` at 1200 × 630.

Netlify builds with `npm run build` and publishes `dist/` (see `netlify.toml`).
