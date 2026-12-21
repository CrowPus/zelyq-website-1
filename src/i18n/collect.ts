import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { siteConfig } from "@/config/site";
import { releases, roadmap } from "@/content/community";
import { featureList } from "@/content/features";
import { afterInstall, navLinks, pillars } from "@/content/home";
import { agentClients, integrationCategories, integrationSafety, integrations } from "@/content/integrations";
import { screenshots } from "@/content/screenshots";
import { legalDocs } from "@/lib/legal";
import { stacks, startExamples } from "@/content/stacks";

/**
 * Every English string the translated pages show — the list each catalogue in src/locales
 * must cover. Two sources: the content modules (walked here), and the code (scanned for
 * t("…") calls and for small local lists with title/body/label/… text).
 * Used by the completeness test and by `npm run i18n:keys`.
 */
export function collectContentStrings(): string[] {
  const out: string[] = [siteConfig.tagline, siteConfig.description];
  for (const f of featureList) {
    out.push(f.name, f.summary, f.headline, f.intro);
    for (const c of f.capabilities) out.push(c.title, c.body);
    for (const q of f.faq) out.push(q.q, q.a);
  }
  for (const i of integrations) out.push(i.description);
  out.push(...integrationCategories);
  for (const s of integrationSafety) out.push(s.title, s.body);
  for (const a of agentClients) out.push(a.name);
  for (const r of releases) {
    out.push(r.summary);
    for (const h of r.highlights) out.push(h.title, h.body);
  }
  for (const s of roadmap) {
    out.push(s.stage, s.title);
    for (const i of s.items) out.push(i.label);
  }
  for (const p of pillars) out.push(p.title, p.body);
  for (const s of afterInstall) out.push(s.title, s.body);
  for (const l of navLinks) out.push(l.label);
  for (const s of Object.values(screenshots)) out.push(s.alt);
  for (const d of legalDocs) out.push(d.name, d.line);
  for (const s of stacks) out.push(s.line);
  out.push(...startExamples);
  return out;
}

/** Folders whose code is shown on translated pages. Docs and shadcn's ui/ are left out. */
const SCAN = ["src/app/[lang]", "src/components"];
const SKIP = [/src\/components\/ui\//, /src\/components\/docs\//, /feature-mockup\.tsx$/, /mock-window\.tsx$/];
const LIST_KEYS = ["title", "body", "label", "line", "cta", "can", "note"];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(p) ? [p] : [];
  });
}

const str = String.raw`"((?:[^"\\]|\\.)*)"`;
const T_CALL = new RegExp(String.raw`\bt\(\s*` + str, "g");
const LIST_ITEM = new RegExp(String.raw`\b(?:${LIST_KEYS.join("|")}):\s*` + str, "g");

export function collectCodeStrings(root = process.cwd()): string[] {
  const out: string[] = [];
  for (const dir of SCAN) {
    for (const file of files(join(root, dir))) {
      const rel = file.slice(root.length + 1).replaceAll("\\", "/");
      if (SKIP.some((re) => re.test(rel))) continue;
      const src = readFileSync(file, "utf8");
      for (const re of [T_CALL, LIST_ITEM]) {
        for (const m of src.matchAll(re)) out.push(JSON.parse(`"${m[1]}"`) as string);
      }
    }
  }
  return out;
}

/** The full, de-duplicated, sorted list of strings to translate. */
export function collectStrings(root?: string): string[] {
  return [...new Set([...collectContentStrings(), ...collectCodeStrings(root)])].filter(Boolean).sort();
}
