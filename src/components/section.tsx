import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import { cn } from "@/lib/utils";

type SectionLink = { href: string; text: string };

/**
 * A band of the page inside the frame: a hairline on top, then a header row with the
 * section's name on the left and one link on the right.
 */
export function Section({
  id,
  label,
  link,
  children,
  className,
}: {
  id?: string;
  label: string;
  link?: SectionLink;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("border-t px-5 py-16 sm:px-10 sm:py-20 lg:px-14", className)}>
      <div className="mb-10 flex items-center justify-between gap-4">
        <h2 className="label-mono text-primary">{label}</h2>
        {link ? <SectionLinkView {...link} /> : null}
      </div>
      {children}
    </section>
  );
}

export function SectionLinkView({ href, text }: SectionLink) {
  const external = /^https?:/.test(href);
  const cls =
    "group inline-flex items-center gap-1.5 font-mono text-[13px] text-muted-foreground transition-colors hover:text-foreground";
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {text}
        <ArrowUpRightIcon className="size-3.5" />
      </a>
    );
  }
  return (
    <Link href={href as Route} className={cls}>
      {text}
      <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

/** The big statement under a section's header row, with an optional lead paragraph. */
export function SectionIntro({ title, lead, className }: { title: React.ReactNode; lead?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-5xl">{title}</p>
      {lead ? <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">{lead}</p> : null}
    </div>
  );
}
