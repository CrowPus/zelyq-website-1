// Checks the finished build before it goes into an image: every page has what it needs,
// every language has the same pages, and no link inside the site is broken.
// Run after `next build`: node scripts/check-dist.mjs
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, ".next/server/app");
const SITE = "https://zelyq.dev";
const OTHER = ["de", "fr", "es", "pt", "zh", "hi", "it", "ja"];
const problems = [];

if (!fs.existsSync(app)) {
  console.error("No build found in .next/server/app: run the build first.");
  process.exit(1);
}

// Each prerendered page at its address: every language under its prefix ("/en/pricing"), docs at /docs.
const urlOf = (file) => "/" + file.replace(/\.html$/, "");
const files = fs
  .globSync("**/*.html", { cwd: app })
  .filter((f) => !path.basename(f).startsWith("_")) // _not-found, _global-error: checked below
  .sort();
const pages = new Map(files.map((f) => [urlOf(f), f]));
// Files made by route handlers at build time: sitemap.xml, robots.txt, icons, social pictures.
const generated = new Set(fs.globSync("**/*.body", { cwd: app }).map((f) => "/" + f.replace(/\.body$/, "")));
// Answered by the server while it runs, not by a built file. "/" sends visitors to their language.
const served = /^\/$|^\/(api\/health|healthz|mcp|_next\/image|plans-source|faq-source|tracking-source)$|^\/legal-source\/[a-z-]+$/;

const exists = (raw) => {
  const url = decodeURIComponent(raw).replace(/(.)\/$/, "$1");
  if (pages.has(url) || generated.has(url) || served.test(url)) return true;
  if (url.startsWith("/_next/static/")) return fs.existsSync(path.join(root, ".next/static", url.slice("/_next/static/".length)));
  const file = path.join(root, "public", url);
  return fs.existsSync(file) && fs.statSync(file).isFile();
};

for (const [url, file] of pages) {
  const html = fs.readFileSync(path.join(app, file), "utf8");
  const need = (ok, what) => ok || problems.push(`${url}: ${what}`);
  need(/<title>[^<]{5,}<\/title>/.test(html), "no title");
  // At least 20 characters; a Chinese or Japanese character says about as much as two Latin ones.
  const description = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? "";
  const weight = [...description].reduce((n, ch) => n + (/[\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(ch) ? 2 : 1), 0);
  need(weight >= 20, "no description");
  need(new RegExp(`<link rel="canonical" href="${SITE.replace(/\./g, "\\.")}`).test(html), `no canonical address on ${SITE}`);
  need((html.match(/<h1[\s>]/g) ?? []).length === 1, "not exactly one main heading");
  need(
    !/<meta name="robots" content="[^"]*noindex/.test(html) || process.env.SITE_INDEXABLE !== "true",
    "tells search engines to stay away",
  );
  for (const [, link] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"#?]*)/g)) {
    if (!exists(link)) problems.push(`${url}: ${link} is not there`);
  }
}

// Every language has the same pages; the docs are English only and counted apart.
const langOf = (url) => ["en", ...OTHER].find((l) => url === `/${l}` || url.startsWith(`/${l}/`));
const marketing = [...pages.keys()].filter((u) => u !== "/docs" && !u.startsWith("/docs/"));
const langs = Object.fromEntries(["en", ...OTHER].map((l) => [l, 0]));
for (const url of marketing) {
  const lang = langOf(url);
  if (lang) langs[lang]++;
  else problems.push(`${url}: a page outside every language`);
}
if (!marketing.length || Object.values(langs).some((n) => n !== langs.en)) {
  problems.push(`pages by language differ: ${JSON.stringify(langs)}`);
}
for (const url of ["/en", "/en/pricing", "/docs", "/docs/installation"]) if (!pages.has(url)) problems.push(`${url} was not built`);
if (!fs.existsSync(path.join(app, "_not-found.html"))) problems.push("the page-not-found page was not built");
for (const url of ["/sitemap.xml", "/robots.txt"]) if (!generated.has(url)) problems.push(`${url} is not there`);

if (problems.length) {
  console.error([...new Set(problems)].join("\n"));
  process.exit(1);
}
const docs = pages.size - marketing.length;
console.log(`✓ ${pages.size} pages (${langs.en} in each language, ${docs} docs), every inside link works`);
