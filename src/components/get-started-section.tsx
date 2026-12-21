import { ExternalLinkIcon } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { siteConfig } from "@/config/site";
import { afterInstall, quickstart } from "@/content/home";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/translate";

function Command({ lines, copyLabel }: { lines: readonly string[]; copyLabel: string }) {
  return (
    <div className="flex items-start gap-3 rounded-md border bg-terminal p-4 font-mono text-[13px] leading-relaxed text-terminal-foreground">
      <pre className="min-w-0 flex-1 overflow-x-auto">
        {lines.map((l) => (
          <div key={l}>
            <span className="select-none text-primary">$ </span>
            {l}
          </div>
        ))}
      </pre>
      <CopyButton text={lines.join("\n")} label={copyLabel} className="-mt-1 -mr-1 shrink-0 border border-white/10" />
    </div>
  );
}

const tabTrigger =
  "h-12 flex-1 rounded-none border-0 border-b-2 border-transparent font-mono text-[13px] text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-accent/50 data-[state=active]:text-foreground data-[state=active]:shadow-none dark:data-[state=active]:border-primary dark:data-[state=active]:bg-accent/40";

export function GetStartedSection({ lang }: { lang: Locale }) {
  const t = getT(lang);
  const copy = t("Copy");
  return (
    <Section id="get-started" label={t("Get started")} link={{ href: "/docs/installation", text: t("Installation guide") }}>
      <div className="overflow-hidden rounded-lg border">
        <Tabs defaultValue="source" className="gap-0">
          <TabsList className="flex h-auto w-full rounded-none border-b bg-transparent p-0 [&>*+*]:border-l">
            <TabsTrigger value="source" className={tabTrigger}>{t("From source")}</TabsTrigger>
            <TabsTrigger value="docker" className={tabTrigger}>Docker</TabsTrigger>
            <TabsTrigger value="cloud" className={tabTrigger}>{t("Cloud")}</TabsTrigger>
          </TabsList>

          <TabsContent value="source" className="grid lg:grid-cols-2 lg:divide-x">
            <div className="p-6 sm:p-8">
              <h3 className="text-lg font-semibold">{t("Run it on your machine")}</h3>
              <p className="mt-2 text-muted-foreground">
                {t("The web UI opens on localhost:5173, with the server and the agent beside it.")}
              </p>
              <p className="mt-4 font-mono text-xs text-muted-foreground">Node 20.12+ · pnpm 9+ · Linux, macOS, Windows</p>
            </div>
            <div className="border-t p-6 sm:p-8 lg:border-t-0">
              <Command lines={quickstart.source} copyLabel={copy} />
            </div>
          </TabsContent>

          <TabsContent value="docker" className="grid lg:grid-cols-2 lg:divide-x">
            <div className="p-6 sm:p-8">
              <h3 className="text-lg font-semibold">{t("One container, nothing else to install")}</h3>
              <p className="mt-2 text-muted-foreground">
                {t("Zelyq opens on localhost:8787. Your data lives in the zelyq-data volume.")}
              </p>
              <p className="mt-4 font-mono text-xs text-muted-foreground">
                {t("Never run docker compose down -v — it deletes that volume.")}
              </p>
            </div>
            <div className="border-t p-6 sm:p-8 lg:border-t-0">
              <Command lines={quickstart.docker} copyLabel={copy} />
            </div>
          </TabsContent>

          <TabsContent value="cloud" className="grid lg:grid-cols-2 lg:divide-x">
            <div className="p-6 sm:p-8">
              <h3 className="text-lg font-semibold">{t("Nothing to install")}</h3>
              <p className="mt-2 text-muted-foreground">{t("Create an account and start building. There is a free plan.")}</p>
            </div>
            <div className="flex items-center border-t p-6 sm:p-8 lg:border-t-0">
              <Button asChild size="lg">
                <a href={siteConfig.links.signUp}>
                  {t("Create an account")} <ExternalLinkIcon />
                </a>
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        <div className="border-t p-6 sm:p-8">
          <h3 className="label-mono text-primary">{t("After the install")}</h3>
          <ol className="mt-6 grid gap-8 sm:grid-cols-3">
            {afterInstall.map((s, i) => (
              <li key={s.title}>
                <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-2 font-semibold">{t(s.title)}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(s.body)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
