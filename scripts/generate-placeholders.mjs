/**
 * Generates the editorial placeholder imagery referenced by lib/data.ts into
 * /public/work and /public/studio. These are first-party SVGs — swap them for
 * real photography later (the next/image markup stays the same).
 *
 *   node scripts/generate-placeholders.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..", "public");

const PALETTES = {
  lumen: { base: "#f7f4ef", ink: "#111111", sec: "#ed3a24", dark: false },
  marrow: { base: "#111111", ink: "#f7f4ef", sec: "#ed3a24", dark: true },
  tidal: { base: "#f7f4ef", ink: "#111111", sec: "#111111", dark: false },
  meridian: { base: "#111111", ink: "#f7f4ef", sec: "#ed3a24", dark: true },
  cobalt: { base: "#f7f4ef", ink: "#111111", sec: "#1c1b19", dark: false },
};
const EMBER = "#ed3a24";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function gridLines(w, h, color, step) {
  let out = "";
  for (let x = step; x < w; x += step) {
    out += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${color}" stroke-width="1" opacity="0.10"/>`;
  }
  return out;
}

/* Composition templates -------------------------------------------------- */

function statement(w, h, p, { title, kicker, year }) {
  const fg = p.dark ? p.ink : p.ink;
  return `
    <rect width="${w}" height="${h}" fill="${p.base}"/>
    ${gridLines(w, h, fg, Math.round(w / 12))}
    <circle cx="${w * 0.84}" cy="${h * 0.28}" r="${h * 0.5}" fill="${p.sec}" opacity="0.9"/>
    <circle cx="${w * 0.84}" cy="${h * 0.28}" r="${h * 0.5}" fill="none" stroke="${fg}" stroke-width="1.5" opacity="0.25"/>
    <rect x="${w * 0.07}" y="${h * 0.46}" width="${w * 0.16}" height="10" fill="${EMBER}"/>
    <text x="${w * 0.07}" y="${h * 0.2}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(h * 0.032)}" letter-spacing="4" fill="${fg}" opacity="0.7">${esc(kicker)}</text>
    <text x="${w * 0.07}" y="${h * 0.66}" font-family="Georgia, 'Times New Roman', serif" font-size="${Math.round(h * 0.16)}" fill="${fg}">${esc(title)}</text>
    <text x="${w * 0.07}" y="${h * 0.78}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(h * 0.03)}" letter-spacing="3" fill="${fg}" opacity="0.6">APAR · ${esc(year)}</text>`;
}

function poster(w, h, p, { title, kicker }) {
  const initial = title.trim().charAt(0);
  return `
    <rect width="${w}" height="${h}" fill="${p.base}"/>
    <rect x="0" y="0" width="${w}" height="${h * 0.62}" fill="${p.sec}"/>
    <text x="${w * 0.5}" y="${h * 0.46}" text-anchor="middle" font-family="Georgia, serif" font-size="${Math.round(h * 0.42)}" fill="${p.base}" opacity="0.92">${esc(initial)}</text>
    <circle cx="${w * 0.82}" cy="${h * 0.16}" r="${w * 0.05}" fill="${EMBER}"/>
    <text x="${w * 0.08}" y="${h * 0.76}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(h * 0.026)}" letter-spacing="3" fill="${p.ink}" opacity="0.6">${esc(kicker)}</text>
    <text x="${w * 0.08}" y="${h * 0.85}" font-family="Georgia, serif" font-size="${Math.round(h * 0.07)}" fill="${p.ink}">${esc(title)}</text>`;
}

function modular(w, h, p, { kicker }) {
  const cols = 4;
  const rows = 3;
  const cw = w / cols;
  const ch = h / rows;
  let cells = "";
  const opac = [0.12, 0.28, 0.06, 0.2, 0.4, 0.1, 0.24, 0.08, 0.32, 0.14, 0.22, 0.36];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      const isEmber = i === 5;
      cells += `<rect x="${c * cw + 16}" y="${r * ch + 16}" width="${cw - 32}" height="${ch - 32}" fill="${isEmber ? EMBER : p.sec}" opacity="${isEmber ? 1 : opac[i % opac.length]}"/>`;
    }
  }
  return `
    <rect width="${w}" height="${h}" fill="${p.base}"/>
    ${cells}
    <text x="24" y="${h - 24}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(h * 0.03)}" letter-spacing="3" fill="${p.ink}" opacity="0.6">${esc(kicker)}</text>`;
}

function device(w, h, p, { kicker }) {
  const sw = w * 0.6;
  const sh = h * 0.66;
  const sx = (w - sw) / 2;
  const sy = (h - sh) / 2;
  let lines = "";
  for (let i = 0; i < 6; i++) {
    const lw = sw * (i % 2 === 0 ? 0.72 : 0.5) - 64;
    lines += `<rect x="${sx + 32}" y="${sy + 90 + i * 54}" width="${lw}" height="16" rx="8" fill="${p.ink}" opacity="0.18"/>`;
  }
  return `
    <rect width="${w}" height="${h}" fill="${p.sec}"/>
    <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="28" fill="${p.base}"/>
    <rect x="${sx + 32}" y="${sy + 34}" width="${sw * 0.4}" height="20" rx="10" fill="${EMBER}"/>
    ${lines}
    <text x="24" y="${h - 24}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(h * 0.026)}" letter-spacing="3" fill="${p.base}" opacity="0.8">${esc(kicker)}</text>`;
}

function person(w, h, name) {
  const bg = "#ece5d9";
  const tone = "#d6cab7";
  const ink = "#111111";
  return `
    <rect width="${w}" height="${h}" fill="${bg}"/>
    <rect x="0" y="${h * 0.72}" width="${w}" height="${h * 0.28}" fill="${tone}" opacity="0.5"/>
    <circle cx="${w / 2}" cy="${h * 0.86}" r="${w * 0.42}" fill="${tone}"/>
    <circle cx="${w / 2}" cy="${h * 0.4}" r="${w * 0.24}" fill="${ink}" opacity="0.82"/>
    <rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="${ink}" stroke-width="2" opacity="0.08"/>
    <text x="${w / 2}" y="${h - 22}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="26" letter-spacing="2" fill="${ink}" opacity="0.55">${esc(name)}</text>`;
}

function svg(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">${body}</svg>`;
}

function write(rel, content) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  console.log("wrote", rel);
}

/* Build ------------------------------------------------------------------ */

const PROJECTS = [
  { slug: "lumen", title: "Lumen", category: "Brand Identity", year: 2025 },
  { slug: "marrow", title: "Marrow & Co.", category: "Brand & Campaign", year: 2024 },
  { slug: "tidal", title: "Tidal", category: "Brand Strategy", year: 2024 },
  { slug: "meridian", title: "Meridian", category: "Identity & Web", year: 2023 },
  { slug: "cobalt", title: "Cobalt", category: "Brand & Product", year: 2023 },
];

for (const proj of PROJECTS) {
  const p = PALETTES[proj.slug];
  const meta = { title: proj.title, kicker: proj.category, year: proj.year };

  write(`work/${proj.slug}-landscape.svg`, svg(1600, 1000, statement(1600, 1000, p, meta)));
  write(`work/${proj.slug}-portrait.svg`, svg(1080, 1350, poster(1080, 1350, p, meta)));
  write(`work/${proj.slug}-hero.svg`, svg(2000, 1120, statement(2000, 1120, p, meta)));
  write(`work/${proj.slug}-gallery-1.svg`, svg(1600, 1000, modular(1600, 1000, p, meta)));
  write(`work/${proj.slug}-gallery-2.svg`, svg(1080, 1350, device(1080, 1350, p, meta)));
  write(`work/${proj.slug}-gallery-3.svg`, svg(1080, 1350, poster(1080, 1350, p, meta)));
}

const TEAM = ["Priya Anand", "Adam Reyes", "Renu Pillai", "Theo Okafor"];
TEAM.forEach((name, i) => {
  write(`studio/team-${i + 1}.svg`, svg(800, 1000, person(800, 1000, name)));
});

console.log("done");
