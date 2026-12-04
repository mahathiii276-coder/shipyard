# ShipYard

ShipYard is a responsive product catalog built with Next.js, React, TypeScript, and the App Router. Browse six everyday products, view product details and specifications, and compare features.

## Live Website

[Visit ShipYard](https://aravindisdev.github.io/shipyard/)

## Lighthouse Results (Mobile)

- Performance: 99
- Accessibility: 95
- Best Practices: 100
- SEO: 100

## Run locally

Requirements: Node.js 20.9 or later and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000/shipyard/](http://localhost:3000/shipyard/).

## Available commands

```bash
npm run lint
npm run build
npm start
```

The production build creates a static export in `out/`. Run `npm start` after building to preview it locally. It uses port 3000 when available, otherwise it selects the next available port; use the URL printed in the terminal.

## Deploy to GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys the static export. The site is configured for the repository path `/shipyard/`.
