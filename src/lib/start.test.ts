import { describe, expect, it } from "vitest";
import { MAX_PROMPT, startUrl } from "./start";

const returnTo = (href: string) => new URL(new URL(href).searchParams.get("return_to")!);

describe("startUrl", () => {
  it("sends the visitor to sign up, and from there into the app with their idea and stack", () => {
    const href = startUrl({ prompt: "  A REST API for orders  ", stack: "nestjs", lang: "de" });
    const url = new URL(href);
    expect(url.origin + url.pathname).toBe("https://accounts.zelyq.dev/signup");
    expect(url.searchParams.get("lang")).toBe("de");
    const app = returnTo(href);
    expect(app.origin + app.pathname).toBe("https://app.zelyq.dev/");
    expect(app.searchParams.get("prompt")).toBe("A REST API for orders");
    expect(app.searchParams.get("stack")).toBe("nestjs");
  });

  it("falls back to the default stack and keeps the app's length limit", () => {
    const app = returnTo(startUrl({ prompt: "x".repeat(5000), stack: "cobol", lang: "en" }));
    expect(app.searchParams.get("stack")).toBe("vite-react");
    expect(app.searchParams.get("prompt")).toHaveLength(MAX_PROMPT);
    expect(new URL(startUrl({ prompt: "x", lang: "en" })).searchParams.has("lang")).toBe(false);
  });
});
