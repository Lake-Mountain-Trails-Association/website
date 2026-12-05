# Architecture

The LMTA website is a static site built with [Astro](https://astro.build) and served by Cloudflare at lmtautah.org. `npm run build` turns markdown pages into plain HTML in `dist/`. Cloudflare then serves those files as static assets; there is no server code and no database.

## Where things live

| Path | What it is | Who usually edits it |
| --- | --- | --- |
| `src/content/pages/*.md` | One markdown file per page: the words and images | Anyone. Most edits happen here |
| `src/assets/images/` | Photos and pictures that pages use (Astro resizes and optimizes them at build time) | Anyone adding a photo |
| `src/site.config.ts` | Site name, tagline, email address, donate/newsletter links, and the **menu** | Anyone changing a link, an email address or the menu |
| `src/styles/tokens.css` | Brand colours, fonts, spacing and banner height as CSS variables | Rarely; follow `brand/BRAND.md` |
| `src/styles/global.css` | Base styles for text, links, buttons, tables, galleries | Developers |
| `src/components/` | Reusable building blocks (Header, Footer, Banner, Button, …) | Developers |
| `src/layouts/` | Page shells that put the header, banner, content and footer together | Developers |
| `src/pages/` | Astro routes. `index.astro` is the home page, and `[...slug].astro` renders every other markdown page, and `sitemap.xml.ts` builds the sitemap for search engines | Developers |
| `src/content.config.ts` | The frontmatter rules every page must follow | Developers |
| `public/` | Files copied to the site exactly as they are (favicon, `logo.png` for search results, `robots.txt`, `_redirects`, `_headers`) | Rarely |
| `brand/` | Logo files (SVG/PNG/PDF and the original EPS) and `BRAND.md`, the brand guide | Rarely |
| `archive/` | A read-only record of the old Weebly site (raw mirror + captured markdown). **Never edit; never build from it** | Nobody |
| `docs/` | How the site works and how to maintain it | Whoever changes how things work |

## Page frontmatter

Every file in `src/content/pages/` starts like this (the rules are in `src/content.config.ts`):

```markdown
---
title: "Eagle Mountain Bike Park"
description: "One or two sentences about the page for search engines and link previews."
banner:                        # optional
  image: ../../assets/images/bike-park-banner.jpg
  alt: "Riders on the jump line at the Eagle Mountain Bike Park"
  position: "center 40%"      # optional: which part of the photo to keep in view
originalUrl: "https://www.lakemountaintrails.org/eagle-mountain-bike-park.html"  # optional
draft: false                   # optional: true hides the page
---
```

- Each page's URL is its file name: `eagle-mountain-bike-park.md` is served at `/eagle-mountain-bike-park/`. `home.md` holds the home page's text, and `src/pages/index.astro` places it on `/`.
- Don't repeat the title as a `#` heading in the body. The layout prints the title. Body headings start at `##`.
- Images in the body use relative markdown paths, for example `![Alt text](../../assets/images/name.jpg)`. Every image needs real alt text that describes it ("Volunteers raking the new berm on Hickman Hill"), never "Picture" or the file name.
- Links to other pages use the page URL, for example `[calendar page](/get-involved/)`.

## The extra blocks a page may use

Plain markdown covers almost everything. There are only four extra blocks, each written as a `<div>` with a blank line inside on each side so the markdown in between still works:

```markdown
<div class="gallery">

![Alt text](../../assets/images/one.jpg)
![Alt text](../../assets/images/two.jpg)

</div>

<div class="callout">

**Trail work days:** email us to join the next one.

</div>
```

- `gallery`: displays its images as a responsive grid of thumbnails.
- `callout`: a highlighted box for a key message.
- `logos`: a row of sponsor or partner logos, shown whole and never cropped. Use it instead of `gallery` for logos.
- `profile`: a photo beside some text, for board members. Put the image first, then the text:

```markdown
<div class="profile">

![Kamron Wixom smiling in a wide-brimmed hat](../../assets/images/board-kamron-wixom.jpg)

### Kamron Wixom
**President**

Kam is a father of five…

</div>
```

Email addresses never go in page bodies: link to [the contact page](/contact/) instead. The contact page and footer show the address from `src/site.config.ts`, so changing it takes one edit.

Don't add other HTML to pages. If a page needs a new kind of block, add a component or a CSS class here and document it in this section.

## Design tokens

Components and CSS use **only** the variables in `src/styles/tokens.css`: `--color-*`, `--font-*`, `--space-*`, `--radius`, `--shadow`, `--content-width`, `--prose-width` and `--banner-height`. Never hard-code a colour or font anywhere else. The token names are stable; their values come from `brand/BRAND.md`.

## Banners

Banners are a fixed height, `--banner-height` (`clamp(9rem, 22vw, 18rem)`). The photo is cropped to fit (`object-fit: cover`), and `banner.position` in the frontmatter picks which part stays in view. On the old site the banners scaled with the photo and could fill the screen; the cap prevents that.

## Deploying

`npm run build` writes `dist/`. `wrangler.jsonc` tells Cloudflare to serve `dist/` as static assets, using `404.html` for unknown paths. Deploys go through Cloudflare's Git integration (every push to `main` builds and deploys) or `npm run deploy` by hand. `docs/DEPLOYING.md` has the full steps.
