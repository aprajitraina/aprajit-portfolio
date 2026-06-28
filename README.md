# Aprajit Shandilya — Portfolio

Production-ready Vite + React + TypeScript portfolio with Tailwind CSS v4, Framer Motion, and Lucide icons.

## Resume download

Place your PDF at:

`public/Aprajit_Shandilya_Software_Engineer_Resume.pdf`

so the **Download Resume** actions resolve correctly (or update `resumePath` in `src/data/site.ts`).

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Customize

- Content, links, and metrics: `src/data/site.ts` (certifications can include optional `certificateUrl` for PDFs or credential pages, and optional `certificateImage` for files under `public/`, e.g. `public/certificates/`).
- GitHub URL: confirm or edit `SITE.social.github` if your handle differs.
- **Personal projects:** GitHub cards + click-for-brief copy in `src/data/repoBriefs.ts` (extend per repo). This repo’s own GitHub name is usually `portfolio`—that key shows the site brief aligned with this README.

## Stack

React 19, Vite 8, TypeScript, Tailwind CSS 4, Framer Motion, Lucide React.
