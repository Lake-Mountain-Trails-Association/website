#!/usr/bin/env node
/**
 * Post-build content check. Run `npm run build` first, then
 * `node scripts/check-content.mjs` (or `npm run check`).
 *
 * Walks every HTML file in dist/ and fails (exit code 1) with a readable list if:
 *   - an internal link (href="/...") doesn't resolve to a file in dist/
 *   - an image src (or srcset entry) is missing or points at a missing file
 *   - the old domain "lakemountaintrails.org" appears anywhere
 *   - an email address other than the one in src/site.config.ts appears
 *   - search-engine basics are missing: every page needs a <title>, a meta
 *     description and a canonical link (or noindex, like the 404 page);
 *     sitemap.xml must list every indexable page; robots.txt must allow
 *     crawling and point to the sitemap; the home page needs valid JSON-LD;
 *     _headers must keep the workers.dev copies out of search results
 *
 * No dependencies: plain Node.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const OLD_DOMAIN = "lakemountaintrails.org";

if (!existsSync(dist)) {
  console.error("dist/ not found. Run `npm run build` first.");
  process.exit(1);
}

// The one allowed email address, read from site.config.ts without importing TypeScript.
const config = readFileSync(join(root, "src/site.config.ts"), "utf8");
const allowedEmail = config.match(/\bemail\s*:\s*["'`]([^"'`]+)["'`]/)?.[1]?.toLowerCase();
if (!allowedEmail) {
  console.error("Couldn't find `email: \"...\"` in src/site.config.ts.");
  process.exit(1);
}

/** All files under a directory, recursively. */
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = join(dir, d.name);
    return d.isDirectory() ? walk(p) : [p];
  });
}

/** Does an absolute site path like "/about/" or "/_astro/x.jpg" exist in dist/? */
function resolvesInDist(urlPath) {
  let path = urlPath.split(/[?#]/)[0];
  try {
    path = decodeURIComponent(path);
  } catch {
    // leave undecodable paths as they are
  }
  if (path === "" ) return true; // pure "#fragment" or "?query" on the same page
  const target = join(dist, path);
  if (!target.startsWith(dist)) return false;
  const candidates = path.endsWith("/")
    ? [join(target, "index.html")]
    : [target, join(target, "index.html"), `${target}.html`];
  return candidates.some((c) => existsSync(c) && statSync(c).isFile());
}

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&#x2F;/gi, "/").replace(/&#47;/g, "/").replace(/&quot;/g, '"');

const isInternal = (url) => url.startsWith("/") && !url.startsWith("//");

// "name@2x.png" in a file name looks like an email; ignore file extensions.
const FILE_EXT = /\.(png|jpe?g|gif|webp|avif|svg|ico|css|js|mjs|json|xml|txt|woff2?)$/i;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

const problems = [];
const htmlFiles = walk(dist).filter((f) => f.endsWith(".html"));

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const name = relative(dist, file);
  const report = (msg) => problems.push(`${name}: ${msg}`);

  // Internal links (<a>, <link>, anything with href).
  for (const [, raw] of html.matchAll(/\shref\s*=\s*["']([^"']*)["']/gi)) {
    const href = decode(raw.trim());
    if (isInternal(href) && !resolvesInDist(href)) report(`broken link ${href}`);
  }

  // Images: every <img> needs a src, and local files must exist.
  for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
    const src = tag.match(/\ssrc\s*=\s*["']([^"']*)["']/i)?.[1];
    if (!src || !src.trim()) {
      report(`image with no src: ${tag.slice(0, 120)}`);
      continue;
    }
    const decoded = decode(src.trim());
    if (isInternal(decoded) && !resolvesInDist(decoded)) report(`missing image ${decoded}`);
    else if (!/^(https?:|data:|\/)/i.test(decoded)) report(`image src is not a site path: ${decoded}`);
  }

  // srcset on <img> and <source>.
  for (const [, raw] of html.matchAll(/\ssrcset\s*=\s*["']([^"']*)["']/gi)) {
    for (const candidate of decode(raw).split(",")) {
      const url = candidate.trim().split(/\s+/)[0];
      if (url && isInternal(url) && !resolvesInDist(url)) report(`missing image ${url} (srcset)`);
    }
  }

  // Old domain.
  if (html.toLowerCase().includes(OLD_DOMAIN)) {
    const count = html.toLowerCase().split(OLD_DOMAIN).length - 1;
    report(`mentions the old domain ${OLD_DOMAIN} (${count}x)`);
  }

  // Email addresses other than the configured one.
  const others = new Set();
  for (const [email] of html.matchAll(EMAIL)) {
    if (FILE_EXT.test(email)) continue;
    if (email.toLowerCase() !== allowedEmail) others.add(email);
  }
  for (const email of others) report(`unexpected email address ${email} (only ${allowedEmail} is allowed)`);
}

// --- Search-engine basics -------------------------------------------------
const siteUrl = readFileSync(join(root, "astro.config.mjs"), "utf8").match(/^\s*site\s*:\s*["'`]([^"'`]+)["'`]/m)?.[1];
if (!siteUrl) problems.push("astro.config.mjs: no `site: \"https://...\"` set");
const origin = siteUrl ? new URL(siteUrl).origin : "";

/** Page path ("/about/") for an HTML file in dist/. */
const pagePath = (file) => "/" + relative(dist, file).replace(/\\/g, "/").replace(/index\.html$/, "").replace(/\.html$/, "");

const indexable = [];
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const name = relative(dist, file);
  const report = (msg) => problems.push(`${name}: ${msg}`);
  const noindex = /<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(html);

  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim();
  if (!title) report("no <title>");
  const description = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i)?.[1]?.trim();
  if (!description) report("no meta description");
  if (noindex) continue;

  indexable.push(pagePath(file));
  const canonical = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i)?.[1];
  if (!canonical) report("no canonical link (add one, or mark the page noindex)");
  else if (origin && canonical !== origin + pagePath(file)) report(`canonical ${canonical} should be ${origin + pagePath(file)}`);
}

// Home page structured data (JSON-LD) must exist and parse.
const homeFile = join(dist, "index.html");
if (existsSync(homeFile)) {
  const blocks = [...readFileSync(homeFile, "utf8").matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (blocks.length === 0) problems.push("index.html: no JSON-LD structured data");
  for (const [, json] of blocks) {
    try {
      JSON.parse(json);
    } catch {
      problems.push("index.html: JSON-LD structured data is not valid JSON");
    }
  }
}

// sitemap.xml lists exactly the indexable pages, on the real domain.
const sitemapFile = join(dist, "sitemap.xml");
if (!existsSync(sitemapFile)) {
  problems.push("sitemap.xml: missing");
} else {
  const listed = [...readFileSync(sitemapFile, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, u]) => u.trim());
  for (const url of listed) {
    if (origin && !url.startsWith(origin + "/")) problems.push(`sitemap.xml: ${url} is not on ${origin}`);
    else if (!resolvesInDist(new URL(url).pathname)) problems.push(`sitemap.xml: ${url} has no page`);
  }
  const listedPaths = new Set(listed.map((u) => new URL(u).pathname));
  for (const path of indexable) if (!listedPaths.has(path)) problems.push(`sitemap.xml: missing ${path}`);
}

// robots.txt allows crawling and points to the sitemap.
const robotsFile = join(dist, "robots.txt");
if (!existsSync(robotsFile)) {
  problems.push("robots.txt: missing");
} else {
  const robots = readFileSync(robotsFile, "utf8");
  if (/^\s*Disallow:\s*\/\s*$/im.test(robots)) problems.push("robots.txt: blocks the whole site (Disallow: /)");
  if (origin && !robots.includes(`Sitemap: ${origin}/sitemap.xml`)) problems.push(`robots.txt: no "Sitemap: ${origin}/sitemap.xml" line`);
}

// workers.dev copies are noindex, so only the real domain is listed.
const headersFile = join(dist, "_headers");
if (!existsSync(headersFile) || !/workers\.dev\/\*\s*\n\s+X-Robots-Tag:\s*noindex/i.test(readFileSync(headersFile, "utf8"))) {
  problems.push("_headers: no `X-Robots-Tag: noindex` rule for the workers.dev URLs");
}

if (htmlFiles.length === 0) {
  console.error("No HTML files found in dist/. Did the build run?");
  process.exit(1);
}

if (problems.length > 0) {
  console.error(`\nContent check failed: ${problems.length} problem(s) in ${htmlFiles.length} HTML file(s)\n`);
  for (const p of problems) console.error(`  - ${p}`);
  console.error("");
  process.exit(1);
}

console.log(`Content check passed: ${htmlFiles.length} HTML file(s), no problems.`);
