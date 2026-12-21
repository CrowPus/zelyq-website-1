import { FeatureMockup } from "@/components/feature-mockup";
import { Screenshot } from "@/components/screenshot";
import type { Feature } from "@/content/features";
import { screenshots } from "@/content/screenshots";
import type { T } from "@/i18n/translate";

/** A feature's picture: its real screenshot when there is one, else the drawn mockup. */
export function FeatureVisual({ feature, t, priority = false }: { feature: Feature; t: T; priority?: boolean }) {
  if (feature.screenshot) {
    return <Screenshot name={feature.screenshot} alt={t(screenshots[feature.screenshot].alt)} priority={priority} />;
  }
  return (
    <div>
      <FeatureMockup slug={feature.slug} />
      <p className="mt-3 font-mono text-xs text-muted-foreground">{t("Illustration with example data.")}</p>
    </div>
  );
}
