import { describe, expect, it } from "vitest";
import { startUrl } from "./start";

describe("startUrl", () => {
  it("leads to sign-up, and from there into the app, in the visitor's language", () => {
    const url = new URL(startUrl("de"));
    expect(url.origin + url.pathname).toBe("https://accounts.zelyq.dev/signup");
    expect(url.searchParams.get("return_to")).toBe("https://app.zelyq.dev/");
    expect(url.searchParams.get("lang")).toBe("de");
    expect(new URL(startUrl("en")).searchParams.has("lang")).toBe(false);
  });
});
