/**
 * Writes src/locales/_strings.json: every English string the site translates.
 * Run after changing any text, then add the new strings to each catalogue.
 *   npm run i18n:keys
 */
import { writeFileSync } from "node:fs";
import { collectStrings } from "../src/i18n/collect";

const strings = collectStrings();
writeFileSync("src/locales/_strings.json", JSON.stringify(strings, null, 2) + "\n");
console.log(`${strings.length} strings → src/locales/_strings.json`);
