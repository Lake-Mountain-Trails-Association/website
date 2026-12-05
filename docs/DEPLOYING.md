# Deploying

The site is plain static files. `npm run build` writes them to `dist/`, and Cloudflare serves them (`wrangler.jsonc` sets this up). There is no server and no database, so there is nothing to patch or back up apart from this repo.

## Normal flow: Git deploys

Once the Cloudflare project is connected to this GitHub repo:

- **Pull request / other branch:** Cloudflare builds a preview, with its own URL, so reviewers can see the change before it goes live.
- **Merge to `main`:** Cloudflare builds and publishes to lmtautah.org, usually within a couple of minutes.

Nobody needs to run a deploy command.

## One-time setup (done once by an LMTA Cloudflare admin)

1. Add `lmtautah.org` to LMTA's Cloudflare account (LMTA-1).
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Import a repository** and pick `Lake-Mountain-Trails-Association/website`. Then set:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Preview command (for branches other than `main`): leave Cloudflare's default (`npx wrangler preview`), which gives each pull request its own preview URL
   - Production branch: `main`
   - Node version: read from `.node-version` in the repo (Astro needs Node 22 or newer). The dashboard variable `NODE_VERSION=22` does the same job.
3. Under the Worker's **Settings → Domains & Routes**, add the custom domains `lmtautah.org` and `www.lmtautah.org`.
4. Check that https://lmtautah.org loads and that https://lmtautah.org/does-not-exist shows the site's 404 page.

## Search engines (done once)

The site tells search engines about itself; nobody has to maintain this:

- `/sitemap.xml` lists every page. It is built from `src/content/pages/`, so new pages appear in it automatically and drafts don't.
- `public/robots.txt` allows all crawling and points to the sitemap.
- The home page carries structured data (name, "LMTA", logo, location) built from `src/site.config.ts`.
- `public/_headers` marks the `workers.dev` copies of the site `noindex`, so only lmtautah.org shows in results.

To get the site into Google quickly, an LMTA admin does this once:

1. Go to [Google Search Console](https://search.google.com/search-console) and add a **Domain** property for `lmtautah.org`.
2. Google shows a TXT record. In Cloudflare, go to **lmtautah.org → DNS → Records → Add record**, choose type `TXT`, name `@`, and paste the value. Then click **Verify** in Search Console.
3. In Search Console, open **Sitemaps** and submit `https://lmtautah.org/sitemap.xml`.
4. Optional: in [Bing Webmaster Tools](https://www.bing.com/webmasters), choose **Import from Google Search Console**. This also covers DuckDuckGo and Yahoo.

New sites usually take a few days to a few weeks to show up for a name search.

## Manual deploy (fallback)

```bash
npx wrangler login   # once; opens a browser to sign in to Cloudflare
npm run deploy       # builds, then uploads dist/
```

## Rolling back

In the Cloudflare dashboard, open the Worker and go to **Deployments**, then choose **Rollback** on the last good version. Alternatively, revert the bad commit on GitHub; merging the revert deploys the previous site.

## Files that affect how Cloudflare serves the site

- `wrangler.jsonc`: the project name, the asset directory, 404 handling and trailing slashes.
- `public/_redirects`: 301 redirects from the old Weebly `.html` addresses. They only apply to requests that reach this site, so they help old links on lmtautah.org. Links to the old domain lakemountaintrails.org only redirect if LMTA keeps that domain and adds it as a custom domain on this Worker. The board decided to let it lapse, so expect those links to break.
- `public/_headers`: security and cache headers.
