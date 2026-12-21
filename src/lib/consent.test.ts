import { describe, expect, it } from "vitest";
import { checkTracking } from "./consent";
import { readArrival } from "./source";

describe("checkTracking", () => {
  it("runs nothing when the admin switched nothing on", () => {
    expect(checkTracking({})).toEqual({});
    expect(checkTracking(undefined)).toEqual({});
  });

  it("keeps only well-formed ids of known tools", () => {
    expect(checkTracking({ gads: { id: "AW-123456789", label: "abcd_EF" }, meta: { id: "1234567890" } })).toEqual({
      gads: { id: "AW-123456789", label: "abcd_EF" },
      meta: { id: "1234567890" },
    });
    // An id that could break out of a script address, an unknown tool, a missing required id.
    expect(checkTracking({ gads: { id: 'AW-1"><script>' }, tiktok: { id: "1" }, x: { event: "tw-abcd-efgh" } })).toEqual({});
  });
});

describe("readArrival", () => {
  it("keeps the campaign, the sending site and the ad network, never the click id", () => {
    expect(readArrival("?utm_source=Newsletter&utm_campaign=launch&gclid=XYZ123", "https://news.example.com/post")).toEqual({
      utm_source: "newsletter",
      utm_campaign: "launch",
      ad: "google",
      ref: "news.example.com",
    });
  });

  it("ignores our own sites and odd values", () => {
    expect(readArrival("?utm_source=<b>", "https://docs.zelyq.dev/x")).toEqual({});
  });
});
