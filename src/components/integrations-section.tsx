import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { LogoCell } from "@/components/logo-cell";
import { Section } from "@/components/section";
import { integrations } from "@/content/integrations";
import type { Locale } from "@/i18n/config";
import { lhref } from "@/i18n/link";
import { getT } from "@/i18n/translate";

const half = Math.ceil(integrations.length / 2);
const rows = [integrations.slice(0, half), integrations.slice(half)];

/** A row that scrolls sideways forever (static if the visitor prefers less motion). */
function MarqueeRow({ items, reverse = false }: { items: typeof integrations; reverse?: boolean }) {
  return (
    <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className={`flex w-max group-hover:[animation-play-state:paused] ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {[...items, ...items].map((i, n) => (
          <LogoCell key={`${i.slug}-${n}`} slug={i.slug} name={i.name} />
        ))}
      </div>
    </div>
  );
}

/** The thin measuring-tape strip between the two rows. */
function Ruler() {
  return (
    <div aria-hidden="true" className="relative h-8 border-y">
      <div className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,var(--border)_0_1px,transparent_1px_12px)] [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]" />
      <div className="absolute top-1/2 left-1/2 flex h-4 -translate-x-1/2 -translate-y-1/2 gap-[11px]">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="w-px bg-foreground/70" />
        ))}
      </div>
    </div>
  );
}

export function IntegrationsSection({ lang }: { lang: Locale }) {
  const t = getT(lang);
  const cell =
    "group flex items-center gap-2 px-6 py-4 font-mono text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";
  return (
    <Section id="integrations" label={t("Works with everything")} link={{ href: lhref(lang, "/integrations"), text: t("Explore integrations") }}>
      <div className="overflow-hidden rounded-lg border">
        <MarqueeRow items={rows[0]!} />
        <Ruler />
        <MarqueeRow items={rows[1]!} reverse />
        <div className="grid border-t sm:grid-cols-2 sm:divide-x">
          <Link href={lhref(lang, "/integrations")} className={cell}>
            {t("Browse all integrations")} <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link href={lhref(lang, "/integrations#agents")} className={`${cell} border-t sm:border-t-0`}>
            {t("Bring your own AI agent")} <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
