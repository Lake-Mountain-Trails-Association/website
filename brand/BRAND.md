# Lake Mountain Trails Association brand guide

This guide is for anyone making something with the LMTA name on it: the website, a flyer, a social post or a trail sign. It is based on the logo files the board supplied and on what the old Weebly site used. Where something is a guess rather than a fact, it says **(inferred)**.

- **Tagline:** "Your Trails - Your Voice" (use it exactly as written)
- **Description:** "The Lake Mountain Trails Association (LMTA) is a community-driven nonprofit dedicated to developing, maintaining, and advocating for sustainable trails in the Lake Mountain area."

Machine-readable colours are in [`palette.json`](palette.json). The website uses them through CSS variables in [`src/styles/tokens.css`](../src/styles/tokens.css): change colours there, never in components.

---

## 1. Logos

There are two versions. Both are the same diamond: a green upper half (land, with dark green mountains, a tree and a dotted trail) and a blue lower half (water, with the mountains reflected), split by a white name bar with a black outline.

| | Full logo | Acronym logo |
| --- | --- | --- |
| Name bar says | LAKE MOUNTAIN / TRAILS ASSOCIATION | LMTA |
| Files | `lmta-logo-full-ut.*` | `lmta-acronym-logo-full-ut.*` |
| Shape | Wider than tall (about 1.18 : 1) | Taller than wide (about 0.94 : 1) |
| Use it for | The default. Website header, home page, flyers, posters, letterheads, link previews, anywhere people may not know the name yet | Small or square spaces: social media avatars, stickers, merchandise, app icons, and places where the full name is already printed next to it |

### Which file to use

| Use | Format | File |
| --- | --- | --- |
| Website, email signatures, anything on screen that can scale | SVG | `lmta-logo-full-ut.svg`, `lmta-acronym-logo-full-ut.svg` |
| Print (flyers, banners, shirts, signs): send this to printers | PDF (vector) | `lmta-logo-full-ut.pdf`, `lmta-acronym-logo-full-ut.pdf` |
| Professional printer or designer asking for the original | EPS (Adobe Illustrator 30.3, CMYK) | `source/*.eps` |
| Word/Google Docs, slides, social media uploads, anywhere SVG is not accepted | PNG (transparent background) | `*-512w.png` (small), `*-1024w.png` (normal), `*-2048w.png` (large or high-resolution) |

Pick the smallest PNG that is at least twice the size it will be shown, so it stays sharp on high-resolution screens.

### Clear space

Keep an empty margin around the logo on every side equal to **10% of the logo's width**. No text, photo edges or other logos inside it. For the full logo shown 300 px wide, that is 30 px.

### Minimum size

| Logo | Screen | Print | Why |
| --- | --- | --- | --- |
| Full | 200 px wide | 45 mm (1.75 in) wide | "TRAILS ASSOCIATION" is about 3% of the logo's width tall. Below this size it is under 6 px and unreadable |
| Acronym | 48 px wide | 15 mm (0.6 in) wide | "LMTA" stays legible |
| Smaller than that | Use `public/favicon.svg` | Don't print smaller | The favicon is a simplified mark without letters |

### Backgrounds

The logo is drawn for a **white or very light** background (its name bar is white). On a photo or a dark colour, put it on a white panel with the clear space above. Don't place it straight on the dark green footer: the black outline disappears.

### Don'ts

- Don't recolour the logo, swap the green and blue, or make a one-colour version without board approval. No single-colour or reversed (white) version has been supplied yet.
- Don't stretch, squash, rotate or tilt it. Always scale it proportionally.
- Don't retype the name in another font or rearrange the words.
- Don't add drop shadows, glows, outlines or gradients.
- Don't crop it, or cover any part of the diamond.
- Don't put it on a busy photo without a white panel behind it.
- Don't redraw it from a screenshot. Use the files in this folder.

---

## 2. Colour palette

### Logo colours (exact)

These were read from the vector logo. The SVG files store colours as `rgb(x%, y%, z%)`, and each was converted to 0-255 and rounded (for example 55.152893% × 255 = 140.64 → 141). Both logos use the same seven colours. The CMYK values are from the colour operators in the Illustrator EPS files, which are CMYK documents.

| Name | Hex | RGB | CMYK (EPS) | Role in the logo |
| --- | --- | --- | --- | --- |
| Mountain Green | `#8dd249` | 141, 210, 73 | 45, 0, 83, 0 | Upper half of the diamond (land). It is also the only custom swatch saved in the EPS swatch panel |
| Trail Green | `#243a0f` | 36, 58, 15 | 64, 23, 100, 71 | Mountain silhouettes, the tree and the dotted trail lines |
| Lake Blue | `#6cc3e4` | 108, 195, 228 | 58, 7, 5, 0 | Lower half of the diamond (water) |
| Deep Lake Blue | `#4f8eb4` | 79, 142, 180 | 72, 31, 18, 3 | The mountains' reflection in the water |
| Wordmark Black | `#1b1d1a` | 27, 29, 26 | probably 74, 64, 68, 76 **(inferred)** | "TRAILS ASSOCIATION" in the full logo; "LMTA" in the acronym logo |
| Outline Black | `#231f20` | 35, 31, 32 | probably 0, 0, 0, 100 **(inferred)** | Diamond and name-bar outlines; "LAKE MOUNTAIN" in the full logo |
| White | `#ffffff` | 255, 255, 255 | 0, 0, 0, 0 | Name bar |

Which black plays which role was checked by recolouring each one in a copy of the SVG and rendering it. The SVG percentages, and therefore the hex values, are exact. The pairing of the two blacks with the two black CMYK values in the EPS is inferred: `#231f20` is Illustrator's usual screen conversion of 100% K.

For print, use the CMYK values. No Pantone (spot) colours are defined in the source files.

### Web colours (derived and added)

The logo greens and blues are light, so they fail as text on white (see section 3). These colours were added for the website, each for a stated reason.

| Name | Hex | RGB | Derived from | Why it exists |
| --- | --- | --- | --- | --- |
| Deep Lake Blue Text | `#3c6f8e` | 60, 111, 142 | Deep Lake Blue, darkened with the same hue and saturation | The logo blue is only 3.58:1 on white. This one is 5.45:1, so it can be used for links, white-text buttons and focus outlines |
| Deep Lake Blue Hover | `#2d536a` | 45, 83, 106 | Deep Lake Blue, darkened further | Link and button hover state (8.21:1) |
| Mountain Green Text | `#49751d` | 73, 117, 29 | Mountain Green, darkened with the same hue and saturation | For green text or icons on light backgrounds (5.46:1). The logo green is 1.83:1 |
| Mountain Green Hover | `#7dbb40` | 125, 187, 64 | Mountain Green mixed 15% toward Trail Green | Donate button hover. Black text stays 7.32:1 |
| Meadow Tint | `#f4faed` | 244, 250, 237 | 10% Mountain Green on white | Callouts and alternating section backgrounds |
| Lake Tint | `#edf8fc` | 237, 248, 252 | 12% Lake Blue on white | An alternative light panel |
| Muted Ink | `#4a4d48` | 74, 77, 72 | A warm grey close to Wordmark Black | Captions, dates and other secondary text (8.58:1) |
| Strong Border | `#767a72` | 118, 122, 114 | Neutral grey | Form inputs and other edges that must be seen (WCAG needs 3:1; this is 4.38:1) |
| Soft Border | `#d9ddd4` | 217, 221, 212 | Neutral grey | Decorative dividers only (1.38:1) |

### How the website uses them

| CSS variable | Value | Colour |
| --- | --- | --- |
| `--color-primary` | `#8dd249` | Mountain Green (fills only) |
| `--color-primary-dark` | `#243a0f` | Trail Green |
| `--color-secondary` | `#6cc3e4` | Lake Blue (fills only) |
| `--color-secondary-dark` | `#3c6f8e` | Deep Lake Blue Text |
| `--color-accent` / `--color-accent-hover` | `#8dd249` / `#7dbb40` | Donate button |
| `--color-on-accent` | `#1b1d1a` | Text on the Donate button |
| `--color-ink` / `--color-heading` | `#1b1d1a` | Body text and headings (the wordmark black) |
| `--color-ink-muted` | `#4a4d48` | Muted Ink |
| `--color-primary-text` | `#49751d` | Mountain Green Text |
| `--color-link` / `--color-link-hover` | `#3c6f8e` / `#2d536a` | Links |
| `--color-on-secondary-dark` | `#ffffff` | Text on blue buttons |
| `--color-surface` / `--color-header-bg` | `#ffffff` | Page and header |
| `--color-surface-alt` | `#f4faed` | Meadow Tint |
| `--color-surface-lake` | `#edf8fc` | Lake Tint |
| `--color-border` / `--color-border-strong` | `#d9ddd4` / `#767a72` | Borders |
| `--color-footer-bg` / `--color-on-footer` | `#243a0f` / `#ffffff` | Footer |
| `--color-link-on-dark` | `#8dd249` | Footer links |
| `--color-focus` / `--color-focus-on-dark` | `#3c6f8e` / `#6cc3e4` | Keyboard focus outline |
| `--color-logo-*` | exact logo values | For illustrations only, never text |

The rule behind the names: **base colours** (`--color-primary`, `--color-secondary`, `--color-accent`) are the exact logo colours and are used as **fills with dark text on top**. Every **text colour** passes WCAG AA on white and on both tints.

### What the old site used

The old Weebly site (archived in `archive/original/`) used none of the logo colours in its styles. Its theme CSS is black and white (`#000000`, `#ffffff` and translucent blacks, with a 5% grey page background). The site's design settings set body text to `#2a2a2a` and headings to `#363b3e`. The logo was shown as an image (`logo-full.png`). So this palette is new for the website and comes from the logo, not from the old site.

---

## 3. Contrast

WCAG 2.2 AA needs **4.5:1** for normal text and **3:1** for large text (24 px, or 18.66 px bold) and for the edges of controls. Ratios below were calculated with the WCAG relative-luminance formula.

### Pairs the site uses

| Text / foreground | Background | Ratio | Result |
| --- | --- | --- | --- |
| Ink `#1b1d1a` | White `#ffffff` | 16.97:1 | AA |
| Ink `#1b1d1a` | Meadow Tint `#f4faed` | 15.96:1 | AA |
| Ink `#1b1d1a` | Lake Tint `#edf8fc` | 15.71:1 | AA |
| Muted Ink `#4a4d48` | White | 8.58:1 | AA |
| Muted Ink `#4a4d48` | Meadow Tint | 8.07:1 | AA |
| Trail Green `#243a0f` | White | 12.45:1 | AA |
| Trail Green `#243a0f` | Meadow Tint | 11.70:1 | AA |
| Link `#3c6f8e` | White | 5.45:1 | AA |
| Link `#3c6f8e` | Meadow Tint | 5.12:1 | AA |
| Link `#3c6f8e` | Lake Tint | 5.04:1 | AA |
| Link hover `#2d536a` | White | 8.21:1 | AA |
| Mountain Green Text `#49751d` | White | 5.46:1 | AA |
| Mountain Green Text `#49751d` | Meadow Tint | 5.13:1 | AA |
| Ink `#1b1d1a` on Donate button | Mountain Green `#8dd249` | 9.25:1 | AA |
| Ink `#1b1d1a` on Donate hover | `#7dbb40` | 7.32:1 | AA |
| White on blue button | `#3c6f8e` | 5.45:1 | AA |
| White on blue button hover | `#2d536a` | 8.21:1 | AA |
| White (footer text) | Trail Green `#243a0f` | 12.45:1 | AA |
| Mountain Green (footer links) `#8dd249` | Trail Green `#243a0f` | 6.79:1 | AA |
| Focus outline `#3c6f8e` | White | 5.45:1 | Passes 3:1 |
| Focus outline on dark `#6cc3e4` | Trail Green `#243a0f` | 6.26:1 | Passes 3:1 |
| Strong Border `#767a72` | White | 4.38:1 | Passes 3:1 (control edges) |

### Logo colours that fail, and what replaced them

| Pair | Ratio | Verdict | Replacement |
| --- | --- | --- | --- |
| Mountain Green `#8dd249` as text on white | 1.83:1 | Fails everything | Mountain Green Text `#49751d` (5.46:1) |
| White text on Mountain Green | 1.83:1 | Fails | Use Ink text on green (9.25:1) |
| Lake Blue `#6cc3e4` as text on white | 1.99:1 | Fails everything | Deep Lake Blue Text `#3c6f8e` (5.45:1) |
| Deep Lake Blue `#4f8eb4` as text on white | 3.58:1 | Large text only | Deep Lake Blue Text `#3c6f8e` (5.45:1) |
| White text on Deep Lake Blue `#4f8eb4` | 3.58:1 | Large text only | White on `#3c6f8e` (5.45:1) |

Two more things to know:

- **Links must stay underlined.** Link blue against body ink is only 3.12:1, so colour alone isn't a strong enough cue.
- **The green Donate button is light on a white header (1.83:1).** That is allowed because its black label (9.25:1) identifies it, but don't rely on the green shape alone to signal anything.

---

## 4. Typography

| Use | Font | Weights loaded | Source | Licence |
| --- | --- | --- | --- | --- |
| Headings, menu, buttons, form labels | **Montserrat** | 600 SemiBold (menu, buttons, labels), 700 Bold (headings) | [`@fontsource/montserrat`](https://fontsource.org/fonts/montserrat) 5.3.0, self-hosted ([Google Fonts](https://fonts.google.com/specimen/Montserrat)) | SIL Open Font Licence 1.1 |
| Body text | **Cabin** | 400 Regular, 400 Italic, 700 Bold | [`@fontsource/cabin`](https://fontsource.org/fonts/cabin) 5.3.0, self-hosted ([Google Fonts](https://fonts.google.com/specimen/Cabin)) | SIL Open Font Licence 1.1 |

Both are loaded in `src/styles/fonts.css` (Latin subset, `font-display: swap`) and named in `--font-heading` and `--font-body`. Weight tokens: `--font-weight-heading` (700), `--font-weight-ui` (600), `--font-weight-body` (400) and `--font-weight-bold` (700). Using any other weight makes the browser fake it, so add the weight to `fonts.css` and this table first.

**Why these two:**

1. **Continuity.** The old site used exactly this pairing. Its design settings (inline styles in every archived page) set paragraphs to Cabin and headings to Montserrat, with the banner headline in Montserrat Bold. Both were loaded from Weebly's font CDN (`cdn2.editmysite.com/fonts/Cabin` and `/Montserrat`).
2. **They match the logo.** The full logo's lettering looks like Montserrat (see below), so Montserrat headings sit naturally next to it.
3. **Free and self-hostable.** No licence cost or tracking requests.

**Not used: 'Birdseye'.** The old CSS also declares a font called 'Birdseye'. It was the Weebly "Birdseye" theme's default (the theme's HTML classes are `birdseye-header` and so on), and the site's settings overrode it for body text and headings. The font files' name tables show it is **Avenir Next LT W01** (Linotype), a commercial font licensed to Weebly. LMTA has no licence to reuse it, and it was a theme default rather than an LMTA choice **(inferred)**.

### The logo lettering

The logo text has been converted to outlines, and neither the EPS, the SVG nor the PDF names a font. So the typefaces **can't be confirmed** from the files.

- **Full logo:** "LAKE MOUNTAIN" is visually very close to **Montserrat ExtraBold (800)** and "TRAILS ASSOCIATION" to **Montserrat Light (300)**. This was checked by rendering Montserrat next to the logo; letter shapes such as K, M, S and C match. It is still unconfirmed: ask the designer.
- **Acronym logo:** "LMTA" is a heavy, wide sans whose M has a pointed vertex reaching the baseline. It does **not** match Montserrat Black or Arial Black. Unidentified. The closest free substitute for display use is Montserrat Black (900), but don't use it to recreate the logo.

Never retype the logo. Use the logo files.

### Basic type rules for the site

- Body text at least 16 px (1 rem), line height about 1.6, lines no longer than `--prose-width`.
- One `h1` per page (the layout prints it from the title). Body headings start at `##`.
- Bold for emphasis, not ALL CAPS sentences or underlines (underlines mean links).

---

## 5. Voice and tone

The tagline says it: **"Your Trails - Your Voice."** LMTA is a volunteer, community-driven group. The trails belong to everyone who uses them, and the association exists to give those people a say.

- **Community first.** Write "we" and "you". Credit volunteers and partners by name where you can.
- **Plain and friendly.** Short sentences and everyday words, like talking to a neighbour at the trailhead. Explain any acronyms (BLM, OHV) on first use.
- **Inclusive of every trail user.** Riders, hikers, runners, equestrians and families are all part of it. Don't write as if trails are only for one group.
- **Practical.** Say what, when, where and how to help: dates, meeting spots, what to bring.
- **Positive about stewardship.** "Sustainable", "maintain", "advocate" and "develop" are the four verbs in the description. Encourage care for the land and the trails without scolding.
- **Avoid:** hype, jargon, guilt-trips, and sarcasm about land managers or other user groups.

Example: "Join us Saturday at 8 a.m. at the Hickman Hill trailhead to rake the new berm. Bring gloves and water; we'll bring the tools."

---

## 6. File inventory

### `brand/`

| File | What it is |
| --- | --- |
| `BRAND.md` | This guide |
| `palette.json` | The palette in machine-readable form (name, hex, rgb, cmyk, role, CSS token, contrast on white) |
| `lmta-logo-full-ut.svg` | Full logo, vector, for the web |
| `lmta-logo-full-ut.pdf` | Full logo, vector, for print |
| `lmta-logo-full-ut-512w.png`, `-1024w.png`, `-2048w.png` | Full logo, transparent PNG, 512/1024/2048 px wide |
| `lmta-acronym-logo-full-ut.svg` | Acronym (LMTA) logo, vector, for the web |
| `lmta-acronym-logo-full-ut.pdf` | Acronym logo, vector, for print |
| `lmta-acronym-logo-full-ut-512w.png`, `-1024w.png`, `-2048w.png` | Acronym logo, transparent PNG, 512/1024/2048 px wide |
| `source/lmta-logo-full-ut.eps` | Original full logo (Adobe Illustrator 30.3, CMYK) |
| `source/lmta-acronym-logo-full-ut.eps` | Original acronym logo (Adobe Illustrator 30.3, CMYK) |

### Generated from the logo for the website (`public/`)

| File | What it is |
| --- | --- |
| `favicon.svg` | Simplified diamond mark (green land, Trail Green mountains, white bar, blue water and reflection, black outline). It has no letters, because "LMTA" is unreadable at 16 px. Hand-drawn in a 32×32 grid with the exact logo colours |
| `favicon-32.png` | The same mark as a 32×32 PNG with a transparent background, for browsers without SVG favicons |
| `apple-touch-icon.png` | 180×180, acronym logo on solid white, for iOS home screens |
| `og-image.png` | 1200×630, full logo centred on white, for link previews on social media and chat apps |

To regenerate the PNGs, render the PDF logos (for example `pdftocairo -png -transp -scale-to 1400 brand/lmta-logo-full-ut.pdf out`), then centre the result on a white canvas of the right size.
