/**
 * Where the hero's composer leads: sign-up on Zelyq Accounts, which then sends the new account
 * (return_to) into the app, where they write their first idea in the app's own box.
 */
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { ACCOUNTS_URL } from "@/lib/plans";

export function startUrl(lang: Locale): string {
  const signup = new URL(`${ACCOUNTS_URL}/signup`);
  signup.searchParams.set("return_to", `${new URL(siteConfig.links.signIn).origin}/`);
  if (lang !== "en") signup.searchParams.set("lang", lang);
  return signup.toString();
}
