# rsatori

Personal site of Ruslan, a developer in Aktobe. Bots, Go backends, AI, dashboards and the servers behind them.

Static Astro site, deployed to Cloudflare Pages from `main`.

## Stack

- Astro 7 with content collections for work and notes
- Tailwind CSS 4 through the Vite plugin
- TypeScript, Sharp for images
- `@astrojs/rss` and `@astrojs/sitemap`, JSON-LD on every page
- Self-hosted Inter, Lucide and Bootstrap Icons

No UI framework and no client runtime: every effect is a small inline or module script.

## Commands

```fish
bun install
bun run dev          # http://localhost:4321
bun run check        # astro check
bun run build        # static output in dist/
bun run preview      # serve dist/
bun run format       # prettier --write .
```

`bun run release:check` runs the check, the build and the formatting check in one go.

## Structure

```
src/
  assets/        imported images, optimised by Astro
  components/    chrome, home, notes, ui, work
  config/        site settings, navigation, and page copy
  content/
    work/        one folder per case study: index.md + images
    notes/       one folder per note: index.md + optional cover
  layouts/       BaseLayout (metadata, header, footer), LegalLayout
  lib/           schema.org, links, formatting, content helpers
  pages/         routes, RSS, robots.txt
  scripts/       motion.ts, the only shared client script
  styles/        global.css and design tokens
public/          icons, manifest, fonts, headers, redirects
```

Content schemas live in `src/content.config.ts`. Site name, contacts and social links are in `src/config/site.ts`; page copy is in the other files in `src/config`.

## Deploy

The site is served by the `rsatori-web` Cloudflare Worker with the
`rsatori.com` custom domain.

```fish
bun run deploy
```

`wrangler.jsonc` builds `dist/` and uploads it as static assets. There is no
separate Pages build step.

Caching and security headers are in `public/_headers`; redirects are in
`public/_redirects`.

## License

MIT. This site is based on the Lucenta theme by Andrei Alba; the original
notice is kept in [LICENSE](./LICENSE). Font and icon licenses are listed in
[THIRD_PARTY.md](./THIRD_PARTY.md).
