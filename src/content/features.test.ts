import { describe, expect, it } from "vitest";
import { featureList, getFeature, neighbours } from "./features";

describe("features", () => {
  it("has unique slugs", () => {
    const slugs = featureList.map((f) => f.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("finds a feature by slug", () => {
    expect(getFeature("vault")?.name).toBe("Vault");
    expect(getFeature("nope")).toBeUndefined();
  });

  it("wraps around for neighbours", () => {
    const first = featureList[0]!.slug;
    const last = featureList[featureList.length - 1]!.slug;
    expect(neighbours(first).prev.slug).toBe(last);
    expect(neighbours(last).next.slug).toBe(first);
  });
});
