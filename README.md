# harshkumar3014.github.io

Personal research homepage — React + Vite + Tailwind v4 + Framer Motion. Deploys to GitHub Pages on push to `main`.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

## Editing content

Everything shown on the page lives in `src/data.js`:

- `profile`: bio, links, "last updated" stamp
- `papers`: each paper's `areas` drive the filter chips, and `bib` feeds the generated BibTeX
- `news`, `timeline`, `projects`, `skillGroups`, `awards`

The CV served at `/Harsh_Resume.pdf` is `public/Harsh_Resume.pdf`. Copy the root `Harsh_Resume.pdf` over it whenever the resume changes.

## Visuals

Each paper and project has a bespoke animated SVG (`src/components/PaperVisual.jsx`, `ProjectVisual.jsx`) keyed by paper `id` / project `title`. They animate only while on screen and freeze on a static frame under `prefers-reduced-motion`.

## Keyboard

`/` or `⌘K` / `Ctrl K` opens the command menu, which can jump to any section or paper, copy the email, open the CV, or toggle the theme.
