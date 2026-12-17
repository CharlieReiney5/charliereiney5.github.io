# charliereiney5.github.io

Source for my personal site at **https://charliereiney5.github.io**.

## Stack

- [Astro](https://astro.build) static site, TypeScript, plain CSS (tokens in `src/styles/global.css`, light and dark modes)
- Projects are Markdown files in `src/content/projects/`, validated by a typed schema in `src/content.config.ts`
- Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`; pull requests run the build as a check

## Develop

Requires Node 22.12+ and pnpm (`corepack enable`).

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # type check + static build into dist/
```

## Add a project

Create `src/content/projects/<slug>.md` with this frontmatter, then write the description below it:

```yaml
title: My project
summary: One or two sentences (220 characters max).
stack: [TypeScript, React]
status: Live          # Live | In progress | Pre-launch | Archived
repo: https://github.com/...   # public code only
live: https://...              # live product, if any
featured: true        # show on the home page
order: 5              # sort position
```

The page at `/projects/<slug>` is generated automatically.

## Edit the resume

Resume text lives in `src/data/resume.ts`; the page layout reads from it. To offer a PDF, add `public/resume.pdf` and set `hasPdf` to `true` in `src/pages/resume.astro`.

## License

Code is MIT licensed (see `LICENSE`). Written content © Charlie Reiney.
