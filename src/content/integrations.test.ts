import { describe, expect, it } from "vitest";
import { filterIntegrations, integrationCategories, integrations } from "./integrations";

describe("integrations", () => {
  it("has unique slugs and known categories", () => {
    expect(new Set(integrations.map((i) => i.slug)).size).toBe(integrations.length);
    for (const i of integrations) expect(integrationCategories).toContain(i.category);
  });

  it("filters by category", () => {
    const code = filterIntegrations(integrations, "Code", "");
    expect(code.map((i) => i.name)).toEqual(["GitHub", "GitLab", "Bitbucket"]);
    expect(filterIntegrations(integrations, "All", "")).toHaveLength(integrations.length);
  });

  it("searches name, description and category, ignoring case", () => {
    expect(filterIntegrations(integrations, "All", "STRIPE").map((i) => i.slug)).toEqual(["stripe"]);
    expect(filterIntegrations(integrations, "All", "dns").map((i) => i.slug)).toContain("cloudflare");
    expect(filterIntegrations(integrations, "Issues", "slack")).toEqual([]);
  });
});
