# Diary (Astro)

A minimalist static public diary powered by Astro + Tailwind + MDX, with list and calendar views, light/dark theme, and simple SEO.

## Features

- Content Collections: Markdown/MDX entries in `src/content/diary/`
- Views: Recent (top 5), full List, and Calendar by month
- Theming: Light/Dark with system preference + toggle
- MDX: Use lightweight Astro components inside entries
- SEO: Per-page title/description, canonical, Open Graph, Twitter tags
- Clean UI: Header with icons, sticky footer, responsive layout

## Directory Structure

- `src/content/diary/` — your entries (Markdown/MDX)
- `src/pages/` — static pages (index, list, calendar, entry routes)
- `src/components/` — UI components (`EntryList`, `CalendarMonth`)
- `src/layouts/BaseLayout.astro` — global layout + theme + SEO
- `src/styles/tailwind.css` — Tailwind and theme variables

## Usage

1. Install and run dev

```powershell
npm install
npm run dev
```

Open <http://localhost:4321>

1. Add an entry

Create a file in `src/content/diary/`:

```md
---
title: My Day
date: 2025-08-17
tags: [life]
draft: false
summary: A short description.
---

Your diary content here.
```

You can also use `.mdx`. A tiny `Callout` component is available:

```mdx
---
title: MDX Sample
date: 2025-08-18
---

import Callout from '../mdx/Callout.astro'

<Callout>Note inside a callout.</Callout>
```

1. Recent entries

The home page shows the 5 most recent entries. The List page shows all. Calendar groups by month.

## SEO on static pages

Static pages (`index`, `list`, `calendar`) pass props into `BaseLayout.astro`:

```astro
<Base title="Calendar" description="Calendar view of entries" />
```

Optional props supported by the layout:

- `title`, `description`
- `canonical` (absolute or relative), `noindex` (boolean)
- `image` (OG/Twitter), `type` (Open Graph type)

Set `site` in `astro.config.mjs` for absolute canonical/OG URLs.

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview the build
- `npm run check` — typecheck and validate content

## Deploy

Any static host works (Vercel, Netlify, Cloudflare, GitHub Pages). For best SEO, set your production URL in `astro.config.mjs`:

```js
export default defineConfig({ site: 'https://your-domain.tld' });
```

## License

MIT
