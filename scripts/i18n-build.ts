/**
 * Builds src/locales/<lang>.json from a numbered translation file, src/locales/raw/<lang>.txt:
 * one line per string in src/locales/_strings.json order, "N<TAB>translation".
 *   npm run i18n:build -- de fr
 *
 * Product and interface terms (APP_TERMS) take the Zelyq app's own wording, kept in
 * src/locales/app-terms.json, so the site and the product say the same thing.
 * To refresh that file from the app, point APP_LOCALES at its locales folder:
 *   APP_LOCALES=/path/to/Zelyq/apps/web/src/locales npm run i18n:build -- de fr es pt zh hi it ja
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STRINGS = "src/locales/_strings.json";
const APP_TERMS_FILE = "src/locales/app-terms.json";

/**
 * Only product and interface terms take the app's wording. Short marketing phrases like
 * "Build" or "Ship it" mean something else in the app's context, so they keep the site's.
 * "Docs" is left out on purpose: the header needs the short form, the app uses the long one.
 */
const APP_TERMS = [
  "Apps", "Vault", "Pipelines", "Deployments", "Ops", "Studio", "Teams", "Integrations", "Image Studio", "Video Studio",
  "Architect Mode", "Auto Mode", "Environments", "Editor", "Plugins", "Sign in", "Documentation", "Language",
  "Copy", "Create an account", "Search integrations", "All integrations", "Code", "Database & backend", "Design",
  "Payments", "Email", "Monitoring", "Hosting & domains", "Issues", "Messages & alerts", "Image generation",
  "Video generation", "Any MCP client", "Allowed", "Planned", "Done", "Security", "Zelyq home",
];

const strings: string[] = JSON.parse(readFileSync(STRINGS, "utf8"));
const langs = process.argv.slice(2);
let appTerms: Record<string, Record<string, string>> = existsSync(APP_TERMS_FILE)
  ? JSON.parse(readFileSync(APP_TERMS_FILE, "utf8"))
  : {};

const appDir = process.env.APP_LOCALES;
if (appDir) {
  for (const lang of langs) {
    const file = join(appDir, `${lang}.json`);
    if (!existsSync(file)) throw new Error(`APP_LOCALES has no ${lang}.json`);
    const app: Record<string, string> = JSON.parse(readFileSync(file, "utf8"));
    appTerms[lang] = Object.fromEntries(APP_TERMS.filter((k) => app[k]).map((k) => [k, app[k]!]));
  }
  appTerms = Object.fromEntries(Object.entries(appTerms).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(APP_TERMS_FILE, JSON.stringify(appTerms, null, 2) + "\n");
}

for (const lang of langs) {
  const lines = readFileSync(`src/locales/raw/${lang}.txt`, "utf8").split("\n").filter((l) => l.trim());
  if (lines.length !== strings.length) throw new Error(`${lang}: ${lines.length} lines for ${strings.length} strings`);
  const app = appTerms[lang] ?? {};
  const out: Record<string, string> = {};
  let fromApp = 0;
  lines.forEach((line, i) => {
    const tab = line.indexOf("\t");
    const n = Number(line.slice(0, tab));
    if (n !== i + 1) throw new Error(`${lang}: line ${i + 1} is numbered ${line.slice(0, tab)}`);
    const english = strings[i]!;
    const mine = line.slice(tab + 1).trim();
    if (mine.startsWith("TODO:")) throw new Error(`${lang}: line ${n} is not translated yet (${english})`);
    const use = APP_TERMS.includes(english) ? app[english] : undefined;
    if (use) fromApp++;
    out[english] = use ?? mine;
  });
  writeFileSync(`src/locales/${lang}.json`, JSON.stringify(out, null, 2) + "\n");
  console.log(`${lang}: ${strings.length} strings (${fromApp} from the app)`);
}
