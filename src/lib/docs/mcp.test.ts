import { describe, expect, it } from "vitest";
import { handleMcp, protocolVersions, resolvePage } from "./mcp";

const call = (name: string, args: Record<string, unknown>) =>
  handleMcp({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }) as {
    result: { content: { text: string }[]; isError?: boolean };
  };

describe("docs MCP server", () => {
  it("introduces itself in the version the client asks for, or its newest", () => {
    const a = handleMcp({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } }) as { result: Record<string, unknown> };
    expect(a.result.protocolVersion).toBe("2025-06-18");
    expect((a.result.serverInfo as { name: string }).name).toBe("zelyq-docs");
    const b = handleMcp({ jsonrpc: "2.0", id: 2, method: "initialize", params: { protocolVersion: "1999-01-01" } }) as { result: Record<string, unknown> };
    expect(b.result.protocolVersion).toBe(protocolVersions[0]);
  });

  it("answers nothing to notifications, and errors to what it does not know", () => {
    expect(handleMcp({ jsonrpc: "2.0", method: "notifications/initialized" })).toBeNull();
    expect(handleMcp({ jsonrpc: "2.0", id: 3, method: "resources/list" })).toMatchObject({ error: { code: -32601 } });
    expect(handleMcp({ jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "nope" } })).toMatchObject({ error: { code: -32602 } });
    expect(handleMcp("hello")).toMatchObject({ error: { code: -32600 } });
  });

  it("lists three read-only tools", () => {
    const r = handleMcp({ jsonrpc: "2.0", id: 5, method: "tools/list" }) as { result: { tools: { name: string; annotations: { readOnlyHint: boolean } }[] } };
    expect(r.result.tools.map((t) => t.name)).toEqual(["search_docs", "read_doc", "list_docs"]);
    expect(r.result.tools.every((t) => t.annotations.readOnlyHint)).toBe(true);
  });

  it("finds the page that answers a question", () => {
    const r = call("search_docs", { query: "roll back", limit: 3 });
    expect(r.result.content[0]!.text).toContain("https://zelyq.dev/docs/rollback");
    expect(call("search_docs", { query: "" }).result.isError).toBe(true);
    expect(call("search_docs", { query: "qqqzzz" }).result.content[0]!.text).toMatch(/Nothing in the docs matches/);
  });

  it("reads a page, or only one heading of it, by any of its addresses", () => {
    expect(resolvePage("https://zelyq.dev/docs/md/vault.md#add-a-secret")).toEqual({ slug: "vault", anchor: "add-a-secret" });
    expect(resolvePage("/docs/vault/")).toEqual({ slug: "vault", anchor: "" });
    expect(resolvePage("Vault")).toEqual({ slug: "vault", anchor: "" });
    expect(resolvePage("nope")).toBeUndefined();

    const whole = call("read_doc", { page: "vault" }).result.content[0]!.text;
    expect(whole.startsWith("# Vault")).toBe(true);
    const part = call("read_doc", { page: "vault#add-a-secret" }).result.content[0]!.text;
    expect(part.startsWith("## Add a secret")).toBe(true);
    expect(part).not.toContain("## Look after a secret");
    expect(part).toContain("Source: https://zelyq.dev/docs/vault#add-a-secret");
    expect(call("read_doc", { page: "nope" }).result.isError).toBe(true);
  });

  it("lists every page", () => {
    const t = call("list_docs", {}).result.content[0]!.text;
    expect(t).toContain('("installation")');
    expect(t).toContain("## Self-host");
  });
});
