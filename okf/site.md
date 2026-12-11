---
type: Reference
description: How the learn hub site is built, checked and deployed (Next.js static export, build-time MDX, assets-only Worker).
tags: [site, nextjs, mdx, cloudflare, ci]
generated:
  by: claude
  at: 2026-12-11
---

# Site

## Stack (2026-12-11)

- Next.js 16 static export, `basePath` `/blog/learn`, `trailingSlash: true`. Output in `out/`.
- Shell, header (global oriz.in sections and gear), left sidebar and phone drawer come from `@chirag127/layout`. SEO helpers from `@chirag127/seo`, consent from `@chirag127/consent`, ads from `@chirag127/ads`. All four are vendored tarballs in `vendor/`, copied from `.tarballs/` in the `chirag127/oriz-kit` repo. No build step reads a sibling repo, so the hub builds on its own inside the umbrella (`chirag127/oriz-guides`, `hubs/oriz-blog-learn/`).
- MDX is compiled at build time with `@mdx-js/mdx` `evaluate` in `lib/mdx.ts`. No MDX runtime ships to the browser. `fumadocs-core` is used only for frontmatter parsing.
  - Why not `fumadocs-mdx`: its collection API changed in 16.x (macro collections) and its install stalled on this machine. Direct `@mdx-js/mdx` is simpler and has no generated `.source/` folder. Revisit if docs-style features are needed.
- Remark plugins: `remark-gfm`, `lib/remark-mermaid.ts` (fenced `mermaid` to `<Mermaid>`), `lib/remark-glossary.ts` (first use of each term to `<Term>`, native HTML popover, no JS), `lib/remark-headings.ts` (heading ids and the TOC).

## Content rules the build enforces (`lib/posts.ts`)

- Path must be `content/<category>/<subcategory>/<file>.mdx`, and both slugs must be in `lib/taxonomy.ts`.
- The folder decides the listing. Frontmatter `category` must match the folder; frontmatter `subcategory` may differ and is ignored for listings.
- Slugs must be unique, lowercase-hyphen, not equal to a category slug and not `page`.
- Required frontmatter: title, description, slug, hub (`learn`), category, subcategory, tags, type, tldr, author, published, updated, lastChecked (YYYY-MM-DD), sources, ymyl, sensitive.

## URLs

- Home `/blog/learn/`, pages `/blog/learn/page/<n>/`.
- Category `/blog/learn/<category>/`, subcategory `/blog/learn/<category>/<sub>/`, both paginated with `/page/<n>/` (12 per page).
- Post `/blog/learn/<slug>/`. Content links written as `/blog/<slug>/` are rewritten to the in-hub URL when the slug is a post here; other `/blog/...` links stay as oriz.in links.
- Sitemap `/blog/learn/sitemap.xml`. robots.txt belongs to the oriz.in root site.

## Page features

- Breadcrumbs (visible and BreadcrumbList JSON-LD), Article JSON-LD, FAQPage JSON-LD when a `## Common questions` section exists.
- TL;DR box (frontmatter), in-content TOC, right TOC from 1280px (not sticky), key terms box, sources list, related posts (deterministic scoring in `lib/related.ts`).
- Charts: recharts loads only when a chart is near the viewport; a data table is always in the HTML. Mermaid loads the same way; the source is in the HTML until then.
- Ads: one `AdSlot` per listing and per post, never on `sensitive: true` posts. Ads stay off until `NEXT_PUBLIC_ADS_ENABLED` and `NEXT_PUBLIC_ADSENSE_CLIENT` are set at build time.
- Search: Pagefind indexes only `data-pagefind-body` (posts). Ctrl+K palette from the kit.

## Commands

| Job | Command | Healthy output |
| --- | --- | --- |
| Type-check | `pnpm typecheck` | no output, exit 0 |
| Lint | `pnpm lint` | `No fixes applied.` |
| Tests | `pnpm test` | `Tests 8 passed` |
| Build | `pnpm build` | `postbuild: OK` (also fails above 19,000 files) |
| JS budget | `pnpm check:budget` | `Budget OK (limit 300 KB gzip per page, ...)` |
| Preview | `PORT=47391 pnpm preview` | serves `out/` at `/blog/learn/` |
| Deploy | `pnpm deploy` | workers.dev only; the oriz.in route is added by the Finalize stage |

## Gotchas

- Many parallel `pnpm install` runs on the shared store stalled at the linking step on 2026-12-11. A private store fixed it: `pnpm install --store-dir %TEMP%/learn-pnpm-store`.
- Chunk URLs in HTML are percent-encoded (`%5Bslug%5D`); `scripts/check-budget.ts` decodes them before reading files.
- `next-env.d.ts` is generated and git-ignored, so Biome skips it.
