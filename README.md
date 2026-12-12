# Rishikesh S

My portfolio and blog, built with Astro 7 and Tailwind CSS 4. The homepage is an interactive screen print. Use Remix to cycle through four palettes and illustrations.

![Portfolio screenshot](./screenshot.jpg)

## Features

- Responsive portfolio with three Chatbyte case studies and a mobile app showcase
- Light and dark themes
- Reduced-motion support
- Static Astro output with Vercel Analytics
- Self-hosted, preloaded fonts and responsive AVIF/JPEG images
- Content managed from one TypeScript file
- Type-safe MDX blog with RSS feed and sitemap generation

## Requirements

- [Bun 1.3.14](https://bun.sh/)
- Node.js 22.12 or newer (required by Astro 7)

## Local development

```bash
git clone https://github.com/rkeshs/my-portfolio.git
cd my-portfolio
bun install
bun run dev
```

Open `http://localhost:4321`.

Copy `.env.example` to `.env` when you need to override the site URL locally. `ORIGIN` takes precedence over the production URL that `astro.config.ts` falls back to, so canonical URLs, the sitemap, and the RSS feed are correct in every environment.

## Commands

| Command                | Purpose                                            |
| ---------------------- | -------------------------------------------------- |
| `bun run dev`          | Start the development server                       |
| `bun run check`        | Run Astro and TypeScript diagnostics               |
| `bun run format`       | Format supported files with Oxfmt                  |
| `bun run format:check` | Check formatting without changing files            |
| `bun run lint`         | Run Oxlint correctness and code-quality checks     |
| `bun run typecheck`    | Run TypeScript and Astro diagnostics               |
| `bun run build`        | Create the production build in `dist/`             |
| `bun run preview`      | Preview the production build locally               |
| `bun run astro sync`   | Regenerate Astro types after configuration changes |

## Update portfolio content

Edit [`src/lib/data.ts`](src/lib/data.ts) to update personal details, intro, bio, work experience, skills, projects, awards, and education.

The About section uses the camera photo in `src/assets/profile.jpg`. The poster uses a transparent version of that photo in `src/assets/hero-portrait.webp`. Keep both images aligned to the same square crop. If you replace the portrait, check the placement of the Remix illustrations in `PrintPortrait.astro` at desktop and phone sizes.

Each entry in `selectedWork` generates a case study at `/work/<id>/`. Its ID also selects the illustration in [ProjectArtwork.astro](src/components/ProjectArtwork.astro). [Playground.astro](src/components/Playground.astro) pairs personal projects with their screenshots.

For the social preview, capture the light homepage at 1440×900 in reduced-motion mode as `screenshot.jpg`. Open [the crop template](docs/og-image-source.html) locally and capture it at 1200×630 as `public/og.png`.

## Publish a blog post

Add an `.md` or `.mdx` file under [`src/content/blog`](src/content/blog) with this frontmatter:

```yaml
---
title: "Post title"
description: "A concise summary for lists and search results."
pubDate: 2026-07-18
draft: true
---
```

Set `draft` to `false` to include the post in `/blog`, static article routes, and the sitemap. An optional `updatedDate` accepts the same date format.

Published posts also appear in the RSS feed at `/rss.xml`.

## Production verification

```bash
bun install --frozen-lockfile
bun run astro sync
bun run format:check
bun run lint
bun run typecheck
bun run build
```

Dependencies are pinned to exact versions in `package.json`; update `package.json` and `bun.lock` together with Bun.

## Deployment

The site builds to static files in `dist/` and can be deployed to Vercel or any static host. The canonical site URL comes from the `ORIGIN` environment variable, falling back to the production domain configured in `astro.config.ts`.

## License

MIT © 2026 Rishikesh S.
