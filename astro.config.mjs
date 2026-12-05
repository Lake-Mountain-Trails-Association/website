// @ts-check
import { defineConfig } from "astro/config";

// Static site: `npm run build` writes plain HTML/CSS/images to dist/,
// which Cloudflare serves as static assets (see wrangler.jsonc).
export default defineConfig({
  site: "https://lmtautah.org",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory" },
});
