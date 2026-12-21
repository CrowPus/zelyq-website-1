import { describe, expect, it } from "vitest";
import { isLocale, localizePath, splitLocale } from "./config";

describe("i18n config", () => {
  it("recognises locales", () => {
    expect(isLocale("de")).toBe(true);
    expect(isLocale("xx")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });

  it("localizes paths, keeping English and docs unprefixed", () => {
    expect(localizePath("en", "/features")).toBe("/features");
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
    expect(splitLocale("/features")).toEqual({ lang: "en", path: "/features" });
    expect(splitLocale("/")).toEqual({ lang: "en", path: "/" });
  });
});
