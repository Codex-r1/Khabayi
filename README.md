# Portfolio

A personal developer portfolio built with [Astro](https://astro.build): clean white layout, large project cards
with screenshots, smooth scrolling and a quiet cross-fade between pages.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
```

`npm run build` outputs a static site to `dist/`.

## Make it yours

| What | Where |
| --- | --- |
| Name, avatar, headline, tagline, email, socials | `src/data/site.ts` (wrap words in `*asterisks*` in the headline for the serif italic accent) |
| Avatar image | `public/images/avatar.jpg` (square, at least 400×400) |
| About text, skills | `src/data/site.ts` |
| Experience & education | `src/data/site.ts` |
| Your CV | Put it at `public/resume.pdf` |
| Projects | `src/content/projects/*.md` |
| Colors & fonts | `src/styles/global.css` (tokens at the top) |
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
draft: true                # optional: hide it from the site until it's ready
---

## The problem
## What I built
## Outcome
```

Screenshots: put images in `public/images/` (about 2:1, e.g. 1900×950, works best). Add `cover: /images/my-app.jpg` (and `coverAlt`) to the front matter for a
full-width image at the top of the project page, or reference images inline as `![Alt text](/images/my-app-2.png)`.

The four projects that ship with the template are examples. Delete them once you add your own.

## Deploying

Any static host works. The easiest are [Netlify](https://netlify.com), [Vercel](https://vercel.com) or
[Cloudflare Pages](https://pages.cloudflare.com): connect this repo, build command `npm run build`, output directory `dist`.
