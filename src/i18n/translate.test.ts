import { describe, expect, it } from "vitest";
import { collectStrings } from "./collect";
import { catalogs, getT, interpolate } from "./translate";

const strings = collectStrings();
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("translation", () => {
  it("fills in {placeholders}", () => {
    expect(interpolate("Connect {count} services", { count: 16 })).toBe("Connect 16 services");
    expect(interpolate("Keep {unknown}", {})).toBe("Keep {unknown}");
  });

  it("falls back to English", () => {
    expect(getT("en")("Hello there")).toBe("Hello there");
    expect(getT("de")("A string nobody translated")).toBe("A string nobody translated");
  });

  it("finds the strings to translate", () => {
    expect(strings.length).toBeGreaterThan(200);
    expect(strings).toContain("Start building");
    expect(strings).toContain("YAML pipelines in **throwaway containers or on your own machines**.");
  });

  for (const [lang, catalog] of Object.entries(catalogs)) {
    describe(lang, () => {
      it("translates every string", () => {
        const missing = strings.filter((s) => !catalog[s]?.trim());
        expect(missing, `${missing.length} missing in ${lang}.json`).toEqual([]);
      });

      it("keeps every {placeholder}", () => {
        const broken = strings.filter((s) => catalog[s] && placeholders(s).join() !== placeholders(catalog[s]!).join());
        expect(broken).toEqual([]);
      });

      it("keeps the **highlighted phrase** marks", () => {
        const marks = (s: string) => s.split("**").length - 1;
        const broken = strings.filter((s) => catalog[s] && marks(s) !== marks(catalog[s]!));
        expect(broken).toEqual([]);
      });
    });
  }
});
