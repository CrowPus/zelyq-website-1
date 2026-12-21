import { describe, expect, it } from "vitest";
import { brandFill, brandIcons, luminance } from "./brand-icons";
import { integrations } from "@/content/integrations";

describe("brand icons", () => {
  it("computes luminance", () => {
    expect(luminance("000000")).toBe(0);
    expect(luminance("FFFFFF")).toBeCloseTo(1);
  });

  it("draws near-black marks in the text colour", () => {
    expect(brandFill("181717")).toBe("currentColor");
    expect(brandFill("635BFF")).toBe("#635BFF");
  });

  it("has a mark for every integration except Slack", () => {
    const missing = integrations.filter((i) => !brandIcons[i.slug]).map((i) => i.slug);
    expect(missing).toEqual(["slack"]);
  });
});
