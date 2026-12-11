# Andrés Gago Academic Website

Astro site for [andresgago.com](https://andresgago.com/).

Repository: [agagogar/andres-gago-website](https://github.com/agagogar/andres-gago-website) (`main`).

## Project Structure

- `src/pages/`: public pages and routes.
- `src/components/`: visual building blocks shared by pages.
- `src/layouts/`: page shell and shared metadata.
- `src/data/profile.ts`: profile, contact, social, and CV data.
- `src/data/media.ts`: interview programs, outlets, links, and starting times.
- `src/content/research/`: academic research entries; their frontmatter controls where they appear.
- `src/content/teaching/`: teaching and supervising entries.
- `src/content/other-publications/`: articles shown on the Media page.
- `public/andres-gago-cv.pdf`: downloadable CV file.

## Commands

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Editing Content

Most content can be updated by editing Markdown frontmatter files under `src/content`.
The visible components should not need to change when adding papers, courses, or publications.

## Publishing and handoff

- Start from a fresh clone or pull the latest `main` before editing. GitHub access to the repository is needed to push changes.
- The site is hosted on Cloudflare. Recent pushes to `main` have deployed automatically; check the Cloudflare project settings before changing the deployment setup.
- Run `npm run build` before publishing, then verify the result on the live domain after pushing.
- The CV is `public/andres-gago-cv.pdf`. Replace that file to update the PDF while keeping the existing `/andres-gago-cv.pdf` link used by the home and CV pages.
- Cloudflare account access is separate from GitHub access and must be granted to the new account if it needs to manage deployment settings.
