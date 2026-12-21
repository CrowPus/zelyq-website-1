import { Screenshot } from "@/components/screenshot";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { screenshots, type ScreenshotName } from "@/content/screenshots";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/translate";

const views: { id: string; label: string; shot: ScreenshotName; line: string }[] = [
  { id: "build", label: "Build an app", shot: "dashboard", line: "Describe it in a sentence. The agent builds it in its own app, with files you keep." },
  { id: "ship", label: "Ship it", shot: "pipeline", line: "Approve, set up, deploy — every stage and every step of the log in view." },
  { id: "operate", label: "Run it", shot: "ops", line: "Ask Ops. It looks first, shows a plan, and proves the change worked." },
  { id: "secure", label: "Keep it safe", shot: "vault", line: "Every key in one place: where it's used, who changed it, and when." },
];

/** Under the hero: tabs that switch between real Zelyq screens. */
export function ProductShowcase({ lang }: { lang: Locale }) {
  const t = getT(lang);
  return (
    <Tabs defaultValue="build" className="relative mt-16 gap-0 sm:mt-20">
      <TabsList className="mx-auto flex h-auto w-full max-w-2xl justify-start overflow-x-auto rounded-none border-b bg-transparent p-0 [scrollbar-width:none]">
        {views.map((v) => (
          <TabsTrigger
            key={v.id}
            value={v.id}
            className="-mb-px h-11 flex-1 shrink-0 rounded-none border-0 border-b-2 border-transparent bg-transparent px-4 text-sm font-medium whitespace-nowrap text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none dark:data-[state=active]:border-primary dark:data-[state=active]:bg-transparent"
          >
            {t(v.label)}
          </TabsTrigger>
        ))}
      </TabsList>
      {views.map((v) => (
        <TabsContent key={v.id} value={v.id} className="mt-8">
          <p className="mx-auto mb-8 max-w-xl text-center text-lg text-foreground/90">{t(v.line)}</p>
          <Screenshot name={v.shot} alt={t(screenshots[v.shot].alt)} priority={v.id === "build"} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
