/**
 * The shape every page's frontmatter must have. `npm run build` fails with a
 * clear message if a page is missing a required field, so mistakes are caught
 * before anything is deployed.
 */
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: ({ image }) =>
    z.object({
      /** Shown as the page heading and in the browser tab. */
      title: z.string(),
      /** One or two sentences for search engines and link previews. */
      description: z.string(),
      /** Optional banner across the top of the page. Height is fixed by the Banner component. */
      banner: z
        .object({
          image: image(),
          alt: z.string(),
          /** CSS object-position, e.g. "center 30%", to choose which part of the photo shows. */
          position: z.string().default("center"),
        })
        .optional(),
      /** Hide a page without deleting it. */
      draft: z.boolean().default(false),
      /** Where this text came from on the old site, for reference. */
      originalUrl: z.url().optional(),
    }),
});

export const collections = { pages };
