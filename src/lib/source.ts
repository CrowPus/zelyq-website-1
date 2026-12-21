/**
 * Where this visitor arrived from, for Zelyq's own count of which campaigns bring people (Zelyq → Dashboard on the
 * admin): the campaign of the link (utm_source, utm_medium, utm_campaign), the website that sent them (its host
 * only), and whether it was an ad click (the network only, never the click id). Read once, when the site loads, and
 * kept only in this page's memory: nothing is stored on the device, so no consent is needed (TDDDG § 25 is about
 * the device). It travels only in the "Start building" address, to Zelyq Accounts, which keeps it with the account.
 * Carried over from the old site.
 */

const OWN = /(^|\.)zelyq\.(dev|com|store)$/;
const CLICK_IDS: [string, string][] = [
  ["gclid", "google"],
  ["gbraid", "google"],
  ["wbraid", "google"],
  ["fbclid", "meta"],
  ["li_fat_id", "linkedin"],
  ["twclid", "x"],
  ["msclkid", "microsoft"],
];
const WORD = /^[\p{L}\p{N}._~+-][\p{L}\p{N} ._~+-]{0,79}$/u;

/** What the arrival address and referrer say; exported for tests. */
export function readArrival(search: string, referrer: string): Record<string, string> {
  const out: Record<string, string> = {};
  try {
    const q = new URLSearchParams(search);
    for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
      const value = q.get(key)?.trim();
      if (value && WORD.test(value)) out[key] = value.toLowerCase();
    }
    const ad = CLICK_IDS.find(([key]) => q.has(key));
    if (ad) out.ad = ad[1];
    if (referrer) {
      const host = new URL(referrer).hostname.toLowerCase();
      if (host && !OWN.test(host)) out.ref = host;
    }
  } catch {
    // A strange address or referrer: counted as direct.
  }
  return out;
}

let arrived: Record<string, string> | null = null;

/** Notes where the visitor arrived from, once, on the page they landed on (the address changes as they move on). */
export function captureArrival() {
  arrived ??= readArrival(window.location.search, document.referrer);
}

/** The sign-up address with where this visitor came from added (nothing, if they came directly). */
export function withSource(href: string): string {
  if (!arrived || !Object.keys(arrived).length) return href;
  const url = new URL(href);
  for (const [key, value] of Object.entries(arrived)) if (!url.searchParams.has(key)) url.searchParams.set(key, value);
  return url.toString();
}
