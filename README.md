# Portfolio

A personal developer portfolio built with [Astro](https://astro.build). Minimal, fast, light/dark aware.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
```

`npm run build` outputs a static site to `dist/`.

## Make it yours

| What | Where |
| --- | --- |
| Name, tagline, email, socials | `src/data/site.ts` |
| About text, skills | `src/data/site.ts` |
| Experience & education | `src/data/site.ts` |
| Your CV | Put it at `public/resume.pdf` |
| Projects | `src/content/projects/*.md` |
| Colors & fonts | `src/styles/global.css` |
| Site URL (for SEO) | `astro.config.mjs` → `site` |

## Adding a project

Create a Markdown file in `src/content/projects/`. The filename becomes the URL
(`my-app.md` → `/projects/my-app/`).

```md
---
title: My App
summary: One sentence on what it is and why it matters.
category: professional     # or: academic
year: 2025
role: Full-stack developer # optional
client: Acme Ltd           # optional
stack: [React, Node.js]
liveUrl: https://...       # optional
repoUrl: https://...       # optional
order: 1                   # lower = shown first in its section
---

## The problem
## What I built
## Outcome
```

Screenshots: put images in `public/images/` and reference them as `![Alt text](/images/my-app.png)`.

The four projects that ship with the template are examples. Delete them once you add your own.

## Deploying

Any static host works. The easiest are [Netlify](https://netlify.com), [Vercel](https://vercel.com) or
[Cloudflare Pages](https://pages.cloudflare.com): connect this repo, build command `npm run build`, output directory `dist`.
