/**
 * Brings src/locales/raw/<lang>.txt in line with src/locales/_strings.json after strings were
 * added or removed (run `npm run i18n:keys` first). Existing translations are kept from
 * src/locales/<lang>.json; each new string gets a line "N<TAB>TODO: <English>" to translate.
 * Prints how many lines are still to do. `npm run i18n:build` refuses a file with a TODO left.
 *   npm run i18n:sync -- fr de es pt zh hi it ja
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const strings: string[] = JSON.parse(readFileSync("src/locales/_strings.json", "utf8"));

for (const lang of process.argv.slice(2)) {
  const file = `src/locales/${lang}.json`;
  const done: Record<string, string> = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
  let todo = 0;
  const lines = strings.map((english, i) => {
    const have = done[english];
    if (have) return `${i + 1}\t${have}`;
    todo++;
    return `${i + 1}\tTODO: ${english}`;
  });
  writeFileSync(`src/locales/raw/${lang}.txt`, lines.join("\n") + "\n");
  console.log(`${lang}: ${strings.length} lines, ${todo} to translate`);
}
