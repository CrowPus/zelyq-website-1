/**
 * The hand-off from the website's composer to the app: the visitor creates their account on
 * Zelyq Accounts, which then sends them (return_to) to the app's start page with their idea and
 * stack in the address — https://app.zelyq.dev/?prompt=…&stack=… — where the "What will you build
 * today?" box picks them up. Someone already signed in goes straight through.
 */
import { siteConfig } from "@/config/site";
import { defaultStack, isStackId, type StackId } from "@/content/stacks";
import type { Locale } from "@/i18n/config";
import { ACCOUNTS_URL } from "@/lib/plans";

/** The app's own limit for a first description. */
export const MAX_PROMPT = 2000;

export function startUrl({ prompt, stack, lang }: { prompt: string; stack?: string | null; lang: Locale }): string {
  const app = new URL(siteConfig.links.signIn); // https://app.zelyq.dev
  app.pathname = "/";
  const idea = prompt.trim().slice(0, MAX_PROMPT);
  if (idea) app.searchParams.set("prompt", idea);
  app.searchParams.set("stack", isStackId(stack) ? stack : defaultStack);
  const signup = new URL(`${ACCOUNTS_URL}/signup`);
  signup.searchParams.set("return_to", app.toString());
  if (lang !== "en") signup.searchParams.set("lang", lang);
  return signup.toString();
}

export type { StackId };
