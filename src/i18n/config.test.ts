import { describe, expect, it } from "vitest";
import { isLocale, localizePath, negotiateLocale, splitLocale } from "./config";

describe("i18n config", () => {
  it("recognises locales", () => {
    expect(isLocale("de")).toBe(true);
    expect(isLocale("xx")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });

  it("puts every language under its prefix, docs and outside links aside", () => {
    expect(localizePath("en", "/features")).toBe("/en/features");
    expect(localizePath("en", "/")).toBe("/en");
    expect(localizePath("de", "/features")).toBe("/de/features");
    expect(localizePath("de", "/")).toBe("/de");
    expect(localizePath("fr", "/#platform")).toBe("/fr#platform");
    expect(localizePath("ja", "/community#license")).toBe("/ja/community#license");
    expect(localizePath("de", "/docs/installation")).toBe("/docs/installation");
    expect(localizePath("de", "https://github.com")).toBe("https://github.com");
  });

  it("splits a pathname into language and path", () => {
    expect(splitLocale("/de/features")).toEqual({ lang: "de", path: "/features" });
    expect(splitLocale("/de")).toEqual({ lang: "de", path: "/" });
    expect(splitLocale("/en/pricing")).toEqual({ lang: "en", path: "/pricing" });
    expect(splitLocale("/features")).toEqual({ lang: "en", path: "/features" });
    expect(splitLocale("/")).toEqual({ lang: "en", path: "/" });
  });

  it("opens / in the browser's language when we have it", () => {
    expect(negotiateLocale("de-AT,de;q=0.9,en;q=0.8")).toBe("de");
    expect(negotiateLocale("en")).toBe("en");
    expect(negotiateLocale("pt-BR,pt;q=0.9")).toBe("pt");
    expect(negotiateLocale("zh-CN")).toBe("zh");
    expect(negotiateLocale("nl,fr;q=0.5")).toBe("fr");
    expect(negotiateLocale("en;q=0.2,ja;q=0.9")).toBe("ja");
    expect(negotiateLocale("nl")).toBe("en");
    expect(negotiateLocale(null)).toBe("en");
    expect(negotiateLocale("*")).toBe("en");
  });
});
