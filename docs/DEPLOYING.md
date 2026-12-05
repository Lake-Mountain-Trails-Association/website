# Deploying

The site is plain static files. `npm run build` writes them to `dist/`, and Cloudflare serves them (`wrangler.jsonc` sets this up). There is no server and no database, so there is nothing to patch or back up apart from this repo.

## Normal flow: Git deploys

The Cloudflare Worker `lmta-website` is connected to this GitHub repo (set up 5 December 2026):

- **Pull request / other branch:** Cloudflare builds a preview at `https://<branch-name>-lmta-website.lake-mountain-trail.workers.dev`, so reviewers can see the change before it goes live. The pull request shows a **Workers Builds** check; click it for the build log.
- **Merge to `main`:** Cloudflare builds and publishes to lmtautah.org, usually within a couple of minutes.
- **Every build runs `npm run check` too.** If a change breaks a link, an image or the search setup, the build fails and nothing is published.

Nobody needs to run a deploy command.

## One-time setup (done 5 December 2026; kept here in case it ever has to be redone)

1. Add `lmtautah.org` to LMTA's Cloudflare account (LMTA-1).
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Import a repository** and pick `Lake-Mountain-Trails-Association/website`. Then set:
   - Build command: `npm run build && npm run check` (set it on both the **Production** and **Previews Base** tabs under **Settings → Build**)
   - Deploy command: `npx wrangler deploy`
   - Preview command (for branches other than `main`): leave Cloudflare's default (`npx wrangler preview`), which gives each pull request its own preview URL
   - Production branch: `main`
   - Node version: read from `.node-version` in the repo (Astro needs Node 22 or newer). The dashboard variable `NODE_VERSION=22` is also set and does the same job.
3. Under the Worker's **Domains** tab, make sure **Preview URLs** is turned on. Without it, preview builds succeed but get no URL. `wrangler.jsonc` must also keep its `"previews": {}` block, or preview builds fail.
4. Under **Domains**, add the custom domains `lmtautah.org` and `www.lmtautah.org`.
5. Check that https://lmtautah.org loads and that https://lmtautah.org/does-not-exist shows the site's 404 page.

## Search engines (done once)

The site tells search engines about itself; nobody has to maintain this:

- `/sitemap.xml` lists every page. It is built from `src/content/pages/`, so new pages appear in it automatically and drafts don't.
- `public/robots.txt` allows all crawling and points to the sitemap.
- The home page carries structured data (name, "LMTA", logo, location) built from `src/site.config.ts`.
- `public/_headers` marks the `workers.dev` copies of the site `noindex`, so only lmtautah.org shows in results.

To get the site into Google quickly, an LMTA admin does this once. **Not done yet:** first, the board decides which Google account owns it (Iris ticket LMTA-36). Use an LMTA-owned account whose login sits in LMTA's shared password vault, not a volunteer's personal account. Don't use an account in a Google Workspace LMTA might leave: if the verifying account is deleted, LMTA loses Search Console access. Add a second owner so one lost login doesn't lock LMTA out.

1. Go to [Google Search Console](https://search.google.com/search-console) and add a **Domain** property for `lmtautah.org`.
2. Google shows a TXT record. In Cloudflare, go to **lmtautah.org → DNS → Records → Add record**, choose type `TXT`, name `@`, and paste the value. Then click **Verify** in Search Console.
3. In Search Console, open **Sitemaps** and submit `https://lmtautah.org/sitemap.xml`.
4. Optional: in [Bing Webmaster Tools](https://www.bing.com/webmasters), choose **Import from Google Search Console**. This also covers DuckDuckGo and Yahoo.

New sites usually take a few days to a few weeks to show up for a name search. Google finds the site without this step too (through `robots.txt` and the sitemap), just more slowly and without the reports.

## Manual deploy (fallback)

```bash
npx wrangler login   # once; opens a browser to sign in to Cloudflare
npm run deploy       # builds, then uploads dist/
```

## Troubleshooting

- **A build failed:** open the failed **Workers Builds** check on the pull request (or the Worker's **Deployments** tab) and read the build log. Run `npm run build && npm run check` locally to reproduce.
- **The site loads for others but not for you just after a domain change:** your network's DNS server may be holding an old "not found" answer for up to 30 minutes. Try from a phone on mobile data, or flush that DNS server's cache.
- **A deploy shows "Manually deployed" via Wrangler:** someone ran `npm run deploy` from their computer. That's allowed as a fallback, but the next merge to `main` replaces it.

## Rolling back

In the Cloudflare dashboard, open the Worker and go to **Deployments**, then choose **Rollback** on the last good version. Alternatively, revert the bad commit on GitHub; merging the revert deploys the previous site.

## Files that affect how Cloudflare serves the site

- `wrangler.jsonc`: the project name (must stay `lmta-website`, the Worker's name in Cloudflare), the asset directory, 404 handling, trailing slashes and the `previews` block.
- `.node-version`: the Node version Cloudflare builds with.
- `public/_redirects`: 301 redirects from the old Weebly `.html` addresses. They only apply to requests that reach this site, so they help old links on lmtautah.org. Links to the old domain lakemountaintrails.org only redirect if LMTA keeps that domain and adds it as a custom domain on this Worker. The board decided to let it lapse, so expect those links to break.
- `public/_headers`: security and cache headers, plus `noindex` on the `workers.dev` addresses.
