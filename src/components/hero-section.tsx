import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { CharacterField } from "@/components/character-field";
import { GithubIcon } from "@/components/github-icon";
import { LogoMark } from "@/components/logo";
import { ProductShowcase } from "@/components/product-showcase";
import { StartComposer } from "@/components/start-composer";
import { siteConfig } from "@/config/site";
import { releases } from "@/content/community";
import { stacks, startExamples, type StackId } from "@/content/stacks";
import type { Locale } from "@/i18n/config";
import { lhref } from "@/i18n/link";
import { getT } from "@/i18n/translate";

export function HeroSection({ lang }: { lang: Locale }) {
  const t = getT(lang);
  const latest = releases[0];
  return (
    <section className="relative overflow-hidden px-5 pt-16 pb-10 sm:px-10 sm:pt-24 lg:px-14">
      {/* A soft blue light from above, and the signal: rings of characters leaving the logo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-[420px] bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_oklch,var(--primary)_16%,transparent),transparent)]"
      />
      <CharacterField height={430} originY={196} className="absolute inset-x-0 top-0 hidden sm:block" />
      <CharacterField height={330} originY={164} className="absolute inset-x-0 top-0 sm:hidden" />

      <div className="relative flex flex-col items-center text-center">
        {latest ? (
          <Link
            href={lhref(lang, `/changelog#v${latest.version}`)}
            className="relative mb-10 inline-flex max-w-full items-center gap-2 rounded-full border bg-background py-1 pr-3 pl-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-primary-foreground">v{latest.version}</span>
            <span className="truncate">{t("Image and Video Studio are here")}</span>
            <ArrowRightIcon className="size-3 shrink-0" />
          </Link>
        ) : null}

        <LogoMark size={56} className="mb-8" />

        <h1 className="max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] font-semibold">
          {t("Build it. Secure it.")}
          <br />
          {t("Ship it.")}
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {t("The open-source developer platform. An AI agent builds your app in real files, then Zelyq ships it to your own machines.")}
        </p>

        <div className="mt-9 flex w-full justify-center">
          <StartComposer
            lang={lang}
            copy={{
              label: t("Describe what you want to build"),
              stack: t("Stack"),
              send: t("Start building"),
              steps: [t("Create an account"), t("Connect a model"), t("The agent builds it")],
              carry: t("Your idea and stack wait for you."),
              lines: Object.fromEntries(stacks.map((s) => [s.id, t(s.line)])) as Record<StackId, string>,
              examples: startExamples.map((e) => t(e)),
            }}
          />
        </div>
        <p className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <Link href="/docs/installation" className="inline-flex items-center gap-1.5 underline decoration-border underline-offset-4 hover:text-foreground">
            <ArrowDownIcon className="size-3.5" /> {t("Self-host it")}
          </Link>
          <span>{t("Open source, AGPL-3.0")}</span>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 underline decoration-border underline-offset-4 hover:text-foreground"
          >
            <GithubIcon className="size-3.5" /> {t("View the code")}
          </a>
        </p>
      </div>

      <ProductShowcase lang={lang} />
    </section>
  );
}
