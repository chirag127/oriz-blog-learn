---
okf_version: "0.3"
title: Oriz blog learn knowledge
description: Content layout, frontmatter contract, migration record and decisions for the learn hub (oriz.in/blog/learn/).
license: "MIT"
---

# Oriz blog learn knowledge

The learn hub covers learning, science and culture: exams, study skills, English, languages, science and space, history, culture and festivals, books and reading. It is not a YMYL hub.

- [Site](site.md): Next.js static export, build-time MDX, URLs, checks, deploy and gotchas.
- [Decisions](decisions.md): content layout, frontmatter fields, MDX components, migration choices and what is still open.

## Layout

- `content/<category>/<subcategory>/<slug>.mdx`: one post per file. Post URLs are flat, `/blog/<slug>/`, from the frontmatter `slug`.
- `migration.json`: every old item that belongs to this hub, with `old_path`, `old_url_guess`, `new_slug` and `status` (`migrated`, `merged` or `pending`).
- The site (Next.js static export at `/blog/learn/`) lives in this repo: `app/`, `components/`, `lib/`, `scripts/`. See [Site](site.md).
