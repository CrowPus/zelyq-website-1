import { describe, expect, it } from "vitest";
import { formatStars } from "./github-stars";

describe("formatStars", () => {
  it("keeps small numbers as they are", () => {
    expect(formatStars(0)).toBe("0");
    expect(formatStars(15)).toBe("15");
    expect(formatStars(999)).toBe("999");
  });

  it("shortens thousands without rounding up", () => {
    expect(formatStars(1000)).toBe("1k");
    expect(formatStars(1299)).toBe("1.2k");
    expect(formatStars(9999)).toBe("9.9k");
    expect(formatStars(25300)).toBe("25k");
  });
});
