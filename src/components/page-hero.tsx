/** The opening band of an inner page: section name, big title, lead, actions. */
export function PageHero({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  body: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden px-5 pt-16 pb-14 sm:px-10 sm:pt-24 sm:pb-16 lg:px-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-[360px] bg-[radial-gradient(50%_60%_at_30%_0%,color-mix(in_oklch,var(--primary)_16%,transparent),transparent)]"
      />
      <div className="relative max-w-3xl">
        <p className="label-mono text-primary">{eyebrow}</p>
        <h1 className="mt-5 text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1] font-semibold">{title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">{body}</p>
        {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </section>
  );
}
