import { describe, expect, it } from "vitest";
import { readLegal } from "./legal";

// "a@b.co" hidden the way Cloudflare does: the first byte is the key, every other byte is XORed with it.
const hide = (s: string, key = 0x2a) =>
  key.toString(16).padStart(2, "0") + [...s].map((c) => (c.charCodeAt(0) ^ key).toString(16).padStart(2, "0")).join("");

const page = (article: string) => `<!doctype html><html><body><main>
<h1>Legal notice</h1><div class="doc-meta"><span>Version 2</span><span>In effect since 1 May 2026 &amp; later</span></div>
<article class="prose">${article}</article></main></body></html>`;

describe("readLegal", () => {
  it("takes the title, the version lines and the text", () => {
    const t = readLegal(page("<h2>Who</h2><p>Text</p>"));
    expect(t).toEqual({ title: "Legal notice", meta: ["Version 2", "In effect since 1 May 2026 & later"], body: "<h2>Who</h2><p>Text</p>" });
  });

  it("is null for a page that isn't a published text", () => {
    expect(readLegal("<html><h1>Sign in</h1></html>")).toBeNull();
  });

  it("puts hidden e-mail addresses back", () => {
    const t = readLegal(page(`<p><a href="/cdn-cgi/l/email-protection#${hide("a@b.co")}">[email&#160;protected]</a></p>`));
    expect(t?.body).toBe('<p><a href="mailto:a@b.co">a@b.co</a></p>');
  });

  it("removes anything that would run, and keeps links in the reader's language", () => {
    const t = readLegal(
      page('<h2 onclick="x()">A</h2><script>alert(1)</script><a href="javascript:x()">j</a><a href="/legal/privacy">p</a><a href="/cancel">c</a>'),
      "de",
    );
    expect(t?.body).not.toMatch(/onclick|<script|javascript:/);
    expect(t?.body).toContain('href="/de/legal/privacy"');
    expect(t?.body).toContain('href="https://accounts.zelyq.dev/cancel"');
  });

  it("keeps one main heading on the page: the text's own start at the second level", () => {
    expect(readLegal(page("<h3>A</h3><h4>B</h4>"))?.body).toBe("<h2>A</h2><h3>B</h3>");
    expect(readLegal(page("<h1>A</h1><h2>B</h2>"))?.body).toBe("<h2>A</h2><h2>B</h2>");
  });
});
