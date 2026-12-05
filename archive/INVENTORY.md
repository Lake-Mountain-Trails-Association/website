# Inventory: lakemountaintrails.org capture (LMTA-15)

Captured 4 December 2026 from `https://www.lakemountaintrails.org/` (the bare domain redirects there). The site runs on Weebly behind Cloudflare.

- `archive/original/`: the raw `wget` mirror, kept as the record of the old site. Do not edit it.
- `archive/captured-markdown/`: one markdown file per page, with images copied into `archive/captured-markdown/images/`.

## Pages

**Pages in the nav (9).** The blog has **no posts**: its archive reads "No Archives" and the RSS feed (`/blog/feed`) has 0 items. So nav (9) + blog posts (0) = **9 pages**.

| Title | Original URL | Markdown file | Images |
| --- | --- | --- | --- |
| Home | https://www.lakemountaintrails.org/ | [captured-markdown/home.md](captured-markdown/home.md) | 8 |
| About | https://www.lakemountaintrails.org/about.html | [captured-markdown/about.md](captured-markdown/about.md) | 2 |
| The Board | https://www.lakemountaintrails.org/the-board.html | [captured-markdown/the-board.md](captured-markdown/the-board.md) | 6 |
| Our Vision | https://www.lakemountaintrails.org/our-vision.html | [captured-markdown/our-vision.md](captured-markdown/our-vision.md) | 0 |
| Our Trails | https://www.lakemountaintrails.org/our-trails.html | [captured-markdown/our-trails.md](captured-markdown/our-trails.md) | 3 |
| Eagle Mountain Bike Park | https://www.lakemountaintrails.org/eagle-mountain-bike-park.html | [captured-markdown/eagle-mountain-bike-park.md](captured-markdown/eagle-mountain-bike-park.md) | 7 |
| Calendar | https://www.lakemountaintrails.org/calendar.html | [captured-markdown/calendar.md](captured-markdown/calendar.md) | 0 |
| Contact | https://www.lakemountaintrails.org/contact.html | [captured-markdown/contact.md](captured-markdown/contact.md) | 0 |
| Blog | https://www.lakemountaintrails.org/blog.html | [captured-markdown/blog.md](captured-markdown/blog.md) | 1 |

**Pages not in the nav (11).** The site's `sitemap.xml` lists these and they are publicly reachable, but nothing in the nav links to them. They are captured too, so nothing published is lost.

| Title | Original URL | Markdown file | Images |
| --- | --- | --- | --- |
| Biking | https://www.lakemountaintrails.org/biking.html | [captured-markdown/biking.md](captured-markdown/biking.md) | 1 |
| BLM Non-Motorized Trails | https://www.lakemountaintrails.org/blm-non-motorized-trails.html | [captured-markdown/blm-non-motorized-trails.md](captured-markdown/blm-non-motorized-trails.md) | 2 |
| Cranksgiving | https://www.lakemountaintrails.org/cranksgiving.html | [captured-markdown/cranksgiving.md](captured-markdown/cranksgiving.md) | 1 |
| Equestrian | https://www.lakemountaintrails.org/equestrian.html | [captured-markdown/equestrian.md](captured-markdown/equestrian.md) | 1 |
| Events and Programs | https://www.lakemountaintrails.org/events-and-programs.html | [captured-markdown/events-and-programs.md](captured-markdown/events-and-programs.md) | 1 |
| Hickman Hill Beginner Trails | https://www.lakemountaintrails.org/hickman-hill-beginner-trails.html | [captured-markdown/hickman-hill-beginner-trails.md](captured-markdown/hickman-hill-beginner-trails.md) | 25 |
| Hiking and Running | https://www.lakemountaintrails.org/hiking-and-running.html | [captured-markdown/hiking-and-running.md](captured-markdown/hiking-and-running.md) | 1 |
| Motorized | https://www.lakemountaintrails.org/motorized.html | [captured-markdown/motorized.md](captured-markdown/motorized.md) | 1 |
| The Hollow Hackathon | https://www.lakemountaintrails.org/the-hollow-hackathon.html | [captured-markdown/the-hollow-hackathon.md](captured-markdown/the-hollow-hackathon.md) | 1 |
| Trail Therapy | https://www.lakemountaintrails.org/trail-therapy.html | [captured-markdown/trail-therapy.md](captured-markdown/trail-therapy.md) | 15 |
| Untitled | https://www.lakemountaintrails.org/untitled.html | [captured-markdown/untitled.md](captured-markdown/untitled.md) | 0 |

**Not a page:** [captured-markdown/site-footer.md](captured-markdown/site-footer.md) holds the footer text that every page shares.

**Image counts** include page banner and section background images, plus the full-size originals that photo galleries link to. The pages reference 76 images in total; because several are shared (one banner image appears on 5 pages), `archive/captured-markdown/images/` holds 71 unique files.

## What didn't come through

| Item | Where | What it pointed to / did | How it appears now |
| --- | --- | --- | --- |
| Donate button | Home page header | `https://givebutter.com/lake-mountain-trails-association` (Givebutter campaign, hosted outside the site) | A plain link in `home.md`. The Givebutter page itself was not captured. |
| "Stay Informed" sign-up button | Home | Labelled "coming soon". Its link is `javascript:;`, so it went nowhere | Text only ("coming soon") |
| Email registration form ("JOIN US AND RUN") | Untitled page | Weebly form, posting to `https://www.weebly.com/weebly/apps/formSubmit.php` (form id `636435573606546071`); one required field, "Enter Email to register..." Any submissions are stored in the Weebly account, not on the site | A placeholder note in `untitled.md`. The page body is still Weebly's default "Edit this text…" filler |
| Calendar | Calendar page | No calendar widget or embed exists. The page is text only, and its "EVENTS AFFECTING OUR TRAILS" heading has nothing under it | Captured as text |
| Blog | Blog page | No posts. The sidebar shows Weebly's default author filler ("Write something about yourself…") | Captured as-is. `archive/original/blog/category/all.html` duplicates the empty blog page and has no separate markdown file |
| Photo gallery lightbox | Hickman Hill, Trail Therapy | Weebly's JavaScript gallery | Each thumbnail is now a plain image followed by a link to its full-size copy in `archive/captured-markdown/images/` |
| Obfuscated email addresses | Every page footer, Calendar, Contact | Cloudflare email protection (`/cdn-cgi/l/email-protection`) | Decoded into ordinary `mailto:` links (`info@lakemountaintrails.org`, plus a personal address on Contact) |
| Hickman Hill proposal | Hickman Hill | Google Slides deck: `https://docs.google.com/presentation/d/1_ZyHmhh0FdzC89xV-q3Cx3LawfVMP55TFxWCMJoW3QU/edit?usp=sharing` | External link kept. The deck itself was not captured |
| Trailforks region | Our Trails, Motorized | `https://www.trailforks.com/region/eagle-mountain-13896/` | External link kept |
| Weebly platform CSS/JS | Every page | `cdn11.editmysite.com` and `cdn2.editmysite.com` (Weebly's shared framework, which lives outside the site's own domain) | Not mirrored. The site's own theme files under `archive/original/files/` were captured, so the raw HTML still opens, but it looks only partly styled offline |
| Banner/background image references in the raw HTML | `archive/original/*.html` | wget misread Weebly's `url(&quot;…&quot;)` inline styles, so the raw HTML still points at `https://www.lakemountaintrails.org/"/uploads/…` | The image files themselves were fetched into `archive/original/uploads/…/background-images/` and copied to `archive/captured-markdown/images/`. The raw HTML was left exactly as wget produced it |
| Gallery full-size links in the raw HTML | `archive/original/hickman-hill-beginner-trails.html`, `trail-therapy.html` | These pages were fetched in a second pass, so wget did not rewrite their `_orig.jpg` links to local paths | The full-size files were downloaded into `archive/original/uploads/` and are used by the markdown |

## How it was captured

1. `wget --mirror --page-requisites --convert-links --adjust-extension --no-parent --span-hosts --domains=lakemountaintrails.org,www.lakemountaintrails.org -nH https://www.lakemountaintrails.org/`. This run follows `robots.txt`, which blocks only `/ajax/` and `/apps/`.
2. A second `wget --page-requisites --convert-links --adjust-extension` run over every URL in `sitemap.xml`, which picked up the 11 pages that aren't in the nav.
3. Direct downloads of the 10 section background images and the 18 full-size gallery originals that the first two runs missed.
4. A conversion script (BeautifulSoup + markdownify) turned each page's header section and `#wsite-content` block into markdown. It flattened Weebly's column tables, decoded the Cloudflare email links, copied images into `archive/captured-markdown/images/`, and rewrote internal links to point at the other `archive/captured-markdown/*.md` files.
