/**
 * Consent for measuring zelyq.dev's ads (TDDDG § 25, GDPR Art. 6 (1) (a)) — carried over from the old site.
 *
 * - There is no outside analytics on purpose: how people use Zelyq is counted by Zelyq itself, on the admin. The only
 *   tools here measure which ads bring people to Zelyq (Google Ads, Meta, LinkedIn, X).
 * - Which of them run, and their ids, are set in the admin (Zelyq → Website) and read while the site runs
 *   (/tracking-source). A tool is on there only while the published Privacy and Cookie policies name it.
 * - Nothing of them loads before the visitor says yes to marketing. Saying no is as easy as saying yes, and the choice
 *   can be changed or withdrawn at any time (footer → Privacy settings). Withdrawing removes the tools' cookies and
 *   reloads the page, so no script that was loaded stays running.
 * - The choice is kept on this device (zelyq.consent, as the Cookie policy lists) with the date and the list of tools
 *   it covered; a new tool, or 12 months, asks again.
 * Browser only: every function here is called from client components.
 */

export interface Tool {
  id: string;
  name: string;
  company: string;
}

/** What the admin switched on: each running tool with its ids. */
interface Tracking {
  gads?: { id: string; label?: string };
  meta?: { id: string };
  linkedin?: { partner: string; conversion?: string };
  x?: { pixel: string; event?: string };
}

/** The ids end up in script addresses and calls: only their own form passes (Accounts checks the same). */
const FORMS: Record<keyof Tracking, Record<string, RegExp>> = {
  gads: { id: /^AW-\d{6,14}$/, label: /^[A-Za-z0-9_-]{4,40}$/ },
  meta: { id: /^\d{8,20}$/ },
  linkedin: { partner: /^\d{3,12}$/, conversion: /^\d{3,14}$/ },
  x: { pixel: /^[a-z0-9]{4,10}$/, event: /^tw-[a-z0-9]{4,10}-[a-z0-9]{4,10}$/ },
};
const REQUIRED: Record<keyof Tracking, string> = { gads: "id", meta: "id", linkedin: "partner", x: "pixel" };

/** Only well-formed ids of known tools; anything else is dropped. */
export function checkTracking(raw: unknown): Tracking {
  const out: Record<string, Record<string, string>> = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [tool, forms] of Object.entries(FORMS) as [keyof Tracking, Record<string, RegExp>][]) {
    const given = (raw as Record<string, unknown>)[tool];
    if (!given || typeof given !== "object") continue;
    const values: Record<string, string> = {};
    for (const [key, form] of Object.entries(forms)) {
      const value = (given as Record<string, unknown>)[key];
      if (typeof value === "string" && form.test(value)) values[key] = value;
    }
    if (values[REQUIRED[tool]]) out[tool] = values;
  }
  return out as Tracking;
}

let tracking: Tracking = {};
let asked: Promise<void> | null = null;

/** Reads what runs, once per page load. Unreachable or wrong: nothing runs. */
export function loadTracking(): Promise<void> {
  asked ??= fetch("/tracking-source", { headers: { accept: "application/json" }, signal: AbortSignal.timeout(8000) })
    .then((r) => (r.ok ? r.json() : null))
    .then((body: { tools?: unknown } | null) => {
      tracking = checkTracking(body?.tools);
    })
    .catch(() => {
      tracking = {};
    });
  return asked;
}

const CATALOGUE: [keyof Tracking, Tool][] = [
  ["gads", { id: "gads", name: "Google Ads", company: "Google Ireland Ltd." }],
  ["meta", { id: "meta", name: "Meta Pixel", company: "Meta Platforms Ireland Ltd." }],
  ["linkedin", { id: "linkedin", name: "LinkedIn Insight Tag", company: "LinkedIn Ireland Unlimited Company" }],
  ["x", { id: "x", name: "X Pixel", company: "Twitter International Unlimited Company" }],
];

/** The tools running, each needing a yes. */
export const tools = (): Tool[] => CATALOGUE.filter(([key]) => tracking[key]).map(([, tool]) => tool);
/** Whether the site asks at all. */
export const asks = () => tools().length > 0;

export interface Choice {
  marketing: boolean;
}

interface Stored extends Choice {
  v: 2;
  at: string;
  tools: string;
}

const KEY = "zelyq.consent";
const YEAR_MS = 365 * 24 * 60 * 60 * 1000;
const toolsSignature = () =>
  tools()
    .map((t) => t.id)
    .sort()
    .join(",");

export function storedChoice(): Choice | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Stored;
    if (s.v !== 2 || s.tools !== toolsSignature() || Date.now() - Date.parse(s.at) > YEAR_MS) return null;
    return { marketing: Boolean(s.marketing) };
  } catch {
    return null;
  }
}

const listeners = new Set<() => void>();
export function onOpenRequest(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
/** Footer → Privacy settings. */
export function openPrivacySettings() {
  for (const fn of listeners) fn();
}

export function saveChoice(choice: Choice) {
  const before = storedChoice();
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: 2, at: new Date().toISOString(), tools: toolsSignature(), ...choice } satisfies Stored));
  } catch {
    // Storage blocked: this visit follows the choice; the next one asks again.
  }
  if (before?.marketing && !choice.marketing) {
    clearTrackerCookies();
    window.location.reload();
    return;
  }
  apply(choice);
}

// ---------------------------------------------------------------- loading the tools

type Fn = (...args: unknown[]) => void;
interface W extends Window {
  dataLayer?: unknown[];
  gtag?: Fn;
  fbq?: Fn & { queue?: unknown[]; callMethod?: Fn; loaded?: boolean; version?: string; push?: Fn };
  _fbq?: unknown;
  _linkedin_partner_id?: string;
  _linkedin_data_partner_ids?: string[];
  lintrk?: Fn & { q?: unknown[] };
  twq?: Fn & { exe?: Fn; queue?: unknown[] };
}
const w = () => window as unknown as W;

function script(src: string) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const el = document.createElement("script");
  el.async = true;
  el.src = src;
  document.head.appendChild(el);
}

const loaded = new Set<string>();

function loadGoogleAds(id: string) {
  if (loaded.has("gads")) return;
  const win = w();
  win.dataLayer = win.dataLayer ?? [];
  win.gtag = function gtag() {
    // Google's tag reads the arguments object itself.
    // biome-ignore lint/complexity/noArguments: Google's tag expects it
    // eslint-disable-next-line prefer-rest-params
    win.dataLayer!.push(arguments);
  };
  // Consent Mode v2: ads allowed (the visitor said yes), analytics never.
  win.gtag("consent", "default", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "denied" });
  win.gtag("js", new Date());
  script(`https://www.googletagmanager.com/gtag/js?id=${id}`);
  win.gtag("config", id);
  loaded.add("gads");
}

function loadMeta(id: string) {
  if (loaded.has("meta")) return;
  const win = w();
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue!.push(args);
  } as NonNullable<W["fbq"]>;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  win.fbq = fbq;
  win._fbq = fbq;
  script("https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", id);
  fbq("track", "PageView");
  loaded.add("meta");
}

function loadLinkedIn(partner: string) {
  if (loaded.has("linkedin")) return;
  const win = w();
  win._linkedin_partner_id = partner;
  win._linkedin_data_partner_ids = [...(win._linkedin_data_partner_ids ?? []), partner];
  if (!win.lintrk) {
    const lintrk = ((...args: unknown[]) => lintrk.q!.push(args)) as NonNullable<W["lintrk"]>;
    lintrk.q = [];
    win.lintrk = lintrk;
  }
  script("https://snap.licdn.com/li.lms-analytics/insight.min.js");
  loaded.add("linkedin");
}

function loadX(pixel: string) {
  if (loaded.has("x")) return;
  const win = w();
  const twq = ((...args: unknown[]) => (twq.exe ? twq.exe(...args) : twq.queue!.push(args))) as NonNullable<W["twq"]>;
  twq.queue = [];
  win.twq = twq;
  script("https://static.ads-twitter.com/uwt.js");
  twq("config", pixel);
  loaded.add("x");
}

/** Loads what the choice allows. Safe to call again. */
export function apply(choice: Choice | null) {
  if (!choice?.marketing) return;
  if (tracking.gads) loadGoogleAds(tracking.gads.id);
  if (tracking.meta) loadMeta(tracking.meta.id);
  if (tracking.linkedin) loadLinkedIn(tracking.linkedin.partner);
  if (tracking.x) loadX(tracking.x.pixel);
}

/** A page changed inside the site (the router doesn't reload). The first page is counted when each tool loads. */
export function pageView() {
  const win = w();
  if (loaded.has("meta")) win.fbq?.("track", "PageView");
  if (loaded.has("x")) win.twq?.("event", "PageView");
}

/** Someone pressed "Start building" (they go to create an account): the conversion each allowed tool counts. */
export function signUpStarted() {
  const win = w();
  if (loaded.has("gads") && tracking.gads?.label) win.gtag?.("event", "conversion", { send_to: `${tracking.gads.id}/${tracking.gads.label}` });
  if (loaded.has("meta")) win.fbq?.("track", "Lead");
  if (loaded.has("linkedin") && tracking.linkedin?.conversion) win.lintrk?.("track", { conversion_id: Number(tracking.linkedin.conversion) });
  if (loaded.has("x") && tracking.x?.event) win.twq?.("event", tracking.x.event, {});
}

/** The tools' own cookies on this site, removed when consent is withdrawn. */
function clearTrackerCookies() {
  const names = document.cookie.split(";").map((c) => c.split("=")[0]!.trim());
  const ours = /^(_gcl_|_fbp|_fbc|li_|lidc|_twclid|muc_ads|personalization_id)/;
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const name of names.filter((n) => ours.test(n))) {
    for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
  }
}
