import { describe, expect, it } from "vitest";
import { faqHref, formatMoney, isPlans, yearlySaving, type Plan } from "./plans";

const plan = (over: Partial<Plan>): Plan => ({
  id: "x",
  name: "X",
  free: false,
  month: null,
  year: null,
  label: null,
  limits: [],
  ...over,
});

describe("formatMoney", () => {
  it("drops cents on whole amounts and keeps them otherwise", () => {
    expect(formatMoney({ amount: 800, currency: "eur" }, "en")).toBe("€8");
    expect(formatMoney({ amount: 799, currency: "eur" }, "en")).toBe("€7.99");
  });
  it("writes the amount the way each language does", () => {
    // A non-breaking space, so "25" and "€" never land on different lines.
    expect(formatMoney({ amount: 2500, currency: "eur" }, "de")).toBe("25\u00a0€");
  });
});

describe("yearlySaving", () => {
  it("is the best saving of twelve months against a year, rounded down", () => {
    const plans = [
      plan({ month: { amount: 800, currency: "eur" }, year: { amount: 8000, currency: "eur" } }),
      plan({ month: { amount: 2500, currency: "eur" }, year: { amount: 25000, currency: "eur" } }),
      plan({ free: true }),
    ];
    expect(yearlySaving(plans)).toBe(16);
  });
  it("is 0 when no plan has a yearly price", () => {
    expect(yearlySaving([plan({ month: { amount: 800, currency: "eur" } })])).toBe(0);
  });
});

describe("isPlans", () => {
  const good = { plans: [plan({ free: true })], extraStorage: null, onSale: true, testPayments: false };
  it("accepts the shape Accounts sends", () => expect(isPlans(good)).toBe(true));
  it("refuses an empty list or a malformed price", () => {
    expect(isPlans({ ...good, plans: [] })).toBe(false);
    expect(isPlans({ ...good, plans: [{ ...plan({}), month: { amount: "8", currency: "eur" } }] })).toBe(false);
    expect(isPlans(null)).toBe(false);
  });
});

describe("faqHref", () => {
  it("sends old-site links to their new places", () => {
    expect(faqHref("/self-host", "fr")).toBe("/docs/self-hosting");
    expect(faqHref("/license", "de")).toBe("/de/community#license");
    expect(faqHref("/product/vault", "en")).toBe("/en/features/vault");
    expect(faqHref("/legal/withdrawal", "de")).toBe("https://accounts.zelyq.dev/legal/withdrawal?lang=de");
  });
  it("keeps outside links and drops links back to pricing or unknown pages", () => {
    expect(faqHref("https://accounts.zelyq.dev/cancel?lang=fr", "fr")).toBe("https://accounts.zelyq.dev/cancel?lang=fr");
    expect(faqHref("/pricing", "en")).toBeNull();
    expect(faqHref("/somewhere", "en")).toBeNull();
  });
});
