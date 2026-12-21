"use client";

import { type ReactNode, useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const EVENT = "zelyq-docs-tab";

/** Tabs that move together: choosing "Docker" in one block chooses it in every block on the page that has it. */
export function DocTabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [value, setValue] = useState(tabs[0]?.label ?? "");
  const labels = tabs.map((t) => t.label).join("\n");

  useEffect(() => {
    const follow = (e: Event) => {
      const label = (e as CustomEvent<string>).detail;
      if (labels.split("\n").includes(label)) setValue(label);
    };
    window.addEventListener(EVENT, follow);
    return () => window.removeEventListener(EVENT, follow);
  }, [labels]);

  return (
    <Tabs
      value={value}
      onValueChange={(v) => {
        setValue(v);
        window.dispatchEvent(new CustomEvent(EVENT, { detail: v }));
      }}
      className="mt-6 gap-0"
    >
      <TabsList variant="line" className="w-full justify-start gap-1 overflow-x-auto border-b">
        {tabs.map((t) => (
          <TabsTrigger key={t.label} value={t.label} className="flex-none px-3">
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((t) => (
        // Every tab is in the page's HTML, so search engines and "find in page" see them all.
        <TabsContent key={t.label} value={t.label} forceMount className="data-[state=inactive]:hidden">
          {t.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
