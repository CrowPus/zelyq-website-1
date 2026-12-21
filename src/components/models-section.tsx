import { CpuIcon } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { Section, SectionIntro } from "@/components/section";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/translate";
import { brandIcons } from "@/lib/brand-icons";

const models = [
  { name: "Claude", id: "anthropic", icon: "claude" },
  { name: "Gemini", id: "google", icon: "gemini" },
  { name: "OpenAI", id: "openai" },
  { name: "DeepSeek", id: "deepseek", icon: "deepseek" },
  { name: "Mistral", id: "mistral", icon: "mistral" },
  { name: "Grok", id: "xai" },
  { name: "Groq", id: "groq" },
  { name: "OpenRouter", id: "openrouter", icon: "openrouter" },
  { name: "Ollama", id: "custom", icon: "ollama" },
  { name: "vLLM", id: "custom", icon: "vllm" },
] as const;

export function ModelsSection({ lang }: { lang: Locale }) {
  const t = getT(lang);
  return (
    <Section id="models" label={t("Bring your own model")} link={{ href: "/docs/models", text: t("Model setup") }}>
      <SectionIntro
        title={t("Use the model you already pay for.")}
        lead={t("Pick a hosted provider with your own key, or run a model on your own network so your code never leaves it.")}
      />
      <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-5">
        {models.map((m) => {
          const icon = "icon" in m ? brandIcons[m.icon] : undefined;
          return (
            <li key={m.name} className="flex items-center gap-3 bg-background px-5 py-5 text-foreground/75">
              {icon ? <BrandMark icon={icon} mono className="size-5 shrink-0" /> : <CpuIcon className="size-5 shrink-0" strokeWidth={1.75} />}
              <span className="min-w-0">
                <span className="block text-sm font-medium">{m.name}</span>
                <span className="block font-mono text-[11px] text-muted-foreground">{m.id}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
