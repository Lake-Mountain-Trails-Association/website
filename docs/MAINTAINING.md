# Maintaining the site

Recipes for common changes. Each one ends the same way:

1. Run `npm run dev` and check the change at http://localhost:4321.
2. Run `npm run build && npm run check`. Both must pass.
3. Open a pull request. Once someone merges it, Cloudflare deploys it ([DEPLOYING.md](DEPLOYING.md)).

**No computer setup?** You can make small text edits on github.com. Open the file, click the pencil icon, make the change, and choose **Propose changes**. That opens a pull request, and Cloudflare builds a preview of it.

## Edit a page

Open `src/content/pages/<page>.md`. The part between the `---` lines (the "frontmatter") holds the title, description and banner. Everything below it is the page body, in [markdown](https://www.markdownguide.org/basic-syntax/):

```markdown
## A section heading
Some text with **bold** and a [link to another page](/our-trails/).

- a list item
- another
```

Body headings start at `##`, because the page title is printed for you.

## Add a page

1. Copy an existing page in `src/content/pages/` and rename it. The file name becomes the address: `trail-etiquette.md` is served at `/trail-etiquette/`. Use lowercase letters and dashes.
2. Update `title` and `description`, and remove or replace `banner` and `originalUrl`.
3. To show the page in the menu, add it to `nav` in `src/site.config.ts` (see [Change the menu](#change-the-menu)).

To hide a page without deleting it, set `draft: true`.

## Add a photo or a gallery

1. Put the image in `src/assets/images/` with a descriptive name, such as `trail-day-2027-volunteers.jpg`. Use the original large file; the build resizes it.
2. Add it to the page:
   ```markdown
   ![Volunteers raking the new berm on Hickman Hill](../../assets/images/trail-day-2027-volunteers.jpg)
   ```
   The text in `[...]` is the alt text. Describe what the picture shows: people using screen readers rely on it.
3. For several photos in a grid, wrap them in a gallery. Keep the blank lines:
   ```markdown
   <div class="gallery">

   ![Alt text](../../assets/images/one.jpg)
   ![Alt text](../../assets/images/two.jpg)

   </div>
   ```

## Change a banner

In the page's frontmatter:

```yaml
banner:
  image: ../../assets/images/my-wide-photo.jpg
  alt: "What the photo shows"
  position: "center 40%"
```

Banners always have the same fixed height, so wide landscape photos work best. If the wrong part of the photo shows, change `position`: `"center top"`, `"center 30%"` and `"center bottom"` move the visible strip. Remove the whole `banner:` block for no banner.

## Change the menu

Edit `nav` in `src/site.config.ts`. Each item has a `label` (the text shown) and an `href` (`/` plus the page's file name, then `/`). Items can have `children` for a dropdown. The order in the file is the order in the menu.

## Change the email address, donate link or newsletter link

Edit `site.email` or `site.links` in `src/site.config.ts`. The header, footer, home page buttons and contact page all read from there.

The email address appears only there. Some pages also link straight to the newsletter or Trailforks in their text, so after changing one of those URLs, search for the old URL and update any matches:

```bash
grep -rn "old-url-here" src/content/pages public/_redirects
```

## Update the board

Edit `src/content/pages/the-board.md`. Each person is one `profile` block:

```markdown
<div class="profile">

![Jane Doe at the Hidden Hollow trailhead](../../assets/images/board-jane-doe.jpg)

### Jane Doe
**Treasurer**

A short bio.

</div>
```

Copy a block to add someone, delete one to remove someone, and put their photo in `src/assets/images/`.

## Change colours or fonts

Change the values in `src/styles/tokens.css` and keep [brand/BRAND.md](../brand/BRAND.md) in step. Check that text still meets the contrast ratios listed in BRAND.md.

## Something is out of date

If you aren't sure what the right text is, don't guess. Add a row to [CONTENT-REVIEW.md](CONTENT-REVIEW.md) and ask the board.
