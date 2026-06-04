/**
 * Generates public/apar-logo.svg — a self-contained APAR logotype with the
 * Anton typeface embedded (base64) so it renders the real letterforms anywhere
 * (img tags, OG, email). The header/footer use the live <Wordmark> instead.
 *
 *   node scripts/generate-brand.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const RED = "#ED3A24";
const fontPath = join(
  ROOT,
  "node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2",
);
const fontB64 = readFileSync(fontPath).toString("base64");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 200" role="img" aria-label="APAR">
  <defs>
    <style>
      @font-face {
        font-family: 'Anton';
        font-style: normal;
        font-weight: 400;
        src: url(data:font/woff2;base64,${fontB64}) format('woff2');
      }
    </style>
  </defs>
  <rect width="560" height="200" fill="none" />
  <text x="280" y="158" text-anchor="middle" font-family="Anton, 'Arial Narrow', sans-serif" font-size="190" letter-spacing="-4" fill="${RED}">APAR</text>
</svg>
`;

const out = join(ROOT, "public", "apar-logo.svg");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, svg);
console.log("wrote public/apar-logo.svg", `(${(svg.length / 1024).toFixed(0)}kb)`);
