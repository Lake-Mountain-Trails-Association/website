# Lake Mountain Trails Association website

The website for the Lake Mountain Trails Association (LMTA), **lmtautah.org**. *Your Trails - Your Voice.*

The site is built with [Astro](https://astro.build) and hosted on Cloudflare. Each page is a markdown file in [`src/content/pages/`](src/content/pages/).

## Quick start

```bash
npm install
npm run dev        # open http://localhost:4321
```

## I want to…

| Change | Where | How-to |
| --- | --- | --- |
| Fix text on a page | `src/content/pages/<page>.md` | [Edit a page](docs/MAINTAINING.md#edit-a-page) |
| Add a photo or gallery | `src/assets/images/` + the page | [Add a photo](docs/MAINTAINING.md#add-a-photo-or-a-gallery) |
| Change the menu | `src/site.config.ts` | [Change the menu](docs/MAINTAINING.md#change-the-menu) |
| Change the email or donate link | `src/site.config.ts` | [Site settings](docs/MAINTAINING.md#change-the-email-address-donate-link-or-newsletter-link) |
| Update the board | `src/content/pages/the-board.md` | [Board members](docs/MAINTAINING.md#update-the-board) |
| Use the logo or brand colours | `brand/` | [Brand guide](brand/BRAND.md) |
| Publish changes | open a pull request | [Deploying](docs/DEPLOYING.md) |

More detail: [Architecture](docs/ARCHITECTURE.md). AI agents: start with [AGENTS.md](AGENTS.md).

The old Weebly site (lakemountaintrails.org, retired December 2026) is preserved in [`archive/`](archive/INVENTORY.md).
