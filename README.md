# Jitesh Silhi — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Framer Motion.
Exported as a fully static site and deployed to GitHub Pages at <https://jiteshsilhi.github.io>.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build      # static output in ./out
```

## Editing content

All copy, links, experience, projects and the tech stack live in one file:
[`src/data/site.ts`](src/data/site.ts). Anything with `placeholder: true` renders as a clearly
marked "to be added" item — currently the Daily Filmi Games source-code link and the
"More on the way" project slot.

Replace the résumé by overwriting `public/Jitesh_Silhi_Resume.pdf`.

## Structure

```
src/
  app/            layout, page, metadata routes (icon, OG image, sitemap, robots), globals.css (design tokens)
  components/     shared UI (nav, theme toggle, reveal, background network, …)
    sections/     hero, about, experience, projects, tech-stack, contact
  data/site.ts    all content
```

The design system (type, spacing, colour, depth, motion) is documented at the top of
[`src/app/globals.css`](src/app/globals.css).

## Deploy

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which lints,
type-checks, builds and publishes `./out` to GitHub Pages.

One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and
choose **GitHub Actions**. The repository must be named `jiteshsilhi.github.io` for the site to be
served from the root URL.

To serve from a custom domain instead, set `NEXT_PUBLIC_SITE_URL` at build time so canonical URLs,
the sitemap and social previews point at it.
