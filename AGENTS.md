# AGENTS.md

Instructions for AI coding agents (Claude Code, Codex, Cursor and others) and for people working on this repo. Read this file before you change anything.

## What this is

The public website of the **Lake Mountain Trails Association (LMTA)**, a volunteer-run 501(c)(3) trail nonprofit in Eagle Mountain, Utah. It is an [Astro](https://astro.build) static site, served by Cloudflare at **lmtautah.org**. The people who maintain it are volunteers, not web developers. **Keep every change simple enough that the next volunteer can follow it.**

## Commands

```bash
npm install          # once, after cloning
npm run dev          # local preview at http://localhost:4321 (auto-reloads)
npm run build        # build the site into dist/ (fails on bad frontmatter or missing images)
npm run check        # type checks + scripts/check-content.mjs: links, images, emails, search-engine basics (run after build)
npm run deploy       # build and deploy with Wrangler (needs Cloudflare access; normally Git deploys do this)
```

A change is done only when `npm run build && npm run check` passes.

## Map

- `src/content/pages/*.md`: the page text. Each file becomes `/<file-name>/`.
- `src/assets/images/`: images used by pages.
- `src/site.config.ts`: name, tagline, email, links (donate, newsletter, Trailforks) and the **menu**.
- `src/styles/tokens.css`: brand colours, fonts, spacing and banner height. The values come from `brand/BRAND.md`.
- `src/components/`, `src/layouts/`, `src/pages/`: site structure.
- `brand/`: logos and the brand guide.
- `archive/`: a read-only record of the old Weebly site.
- `docs/`: how things work ([ARCHITECTURE.md](docs/ARCHITECTURE.md)), how to make common edits ([MAINTAINING.md](docs/MAINTAINING.md)), how to deploy ([DEPLOYING.md](docs/DEPLOYING.md)), and what the board still needs to confirm ([CONTENT-REVIEW.md](docs/CONTENT-REVIEW.md)).

## Rules

1. **Content goes in markdown, settings go in `site.config.ts`.** The menu, email address and site-wide links (donate, newsletter, Trailforks) live in the config. Components must read them from there. Pages may link to the newsletter or Trailforks in their text, so when one of those URLs changes, search `src/content/pages/` for the old URL too.
2. **Page bodies use plain markdown plus the four blocks in `docs/ARCHITECTURE.md`** (`gallery`, `logos`, `callout`, `profile`). Don't add other HTML. If a new kind of block is genuinely needed, add it as a CSS class or component and document it in ARCHITECTURE.md in the same change.
3. **Never put an email address in a page body.** Link to `/contact/`. The address lives only in `site.config.ts`.
4. **Style only with the variables in `src/styles/tokens.css`.** Never hard-code colours or fonts. Brand colours change in one place.
5. **Banners stay at `--banner-height`.** Don't make them taller or let them scale with the photo; that was the old site's problem.
6. **Every image needs real alt text** that describes it. Name image files in descriptive kebab-case.
7. **Don't edit `archive/`.** It is the historical record of the old site. Don't build from it or link to it.
8. **Don't invent facts** about LMTA: names, dates, trail details, sponsors, numbers. If content is missing or stale, add a row to `docs/CONTENT-REVIEW.md` and leave it to a board member.
9. **No new dependencies, frameworks, trackers or external scripts** without a clear reason written in the pull request. The site should keep working for years with no upkeep.
10. **Never deploy or push to `main` on your own.** Open a pull request. A human merges it, and merging deploys.

## Common tasks

[docs/MAINTAINING.md](docs/MAINTAINING.md) has step-by-step recipes for:
- editing a page
- adding a page
- adding a photo or gallery
- changing a banner
- changing the menu
- updating a board member
- changing the email address or donate link

Follow them; they are the agreed way to make each change.
