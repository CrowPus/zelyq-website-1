"use client";

import { MenuIcon } from "lucide-react";
import { useState } from "react";
import { DocsPages, useDocSection } from "@/components/docs/docs-sidebar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { docSections } from "@/content/docs-nav";

/** On small screens every section and page opens in a drawer. */
export function DocsMobileNav() {
  const [open, setOpen] = useState(false);
  const current = useDocSection();
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="flex h-12 items-center gap-2 text-sm font-medium lg:hidden">
        <MenuIcon aria-hidden="true" className="size-4" /> {current?.title ?? "All pages"}
      </SheetTrigger>
      <SheetContent side="left" className="w-80 max-w-[85vw] gap-0 overflow-y-auto">
        <SheetHeader className="border-b">
          <SheetTitle>Documentation</SheetTitle>
        </SheetHeader>
        <Accordion type="single" collapsible defaultValue={current?.id ?? "start"} className="px-4 pb-8">
          {docSections.map((s) => (
            <AccordionItem key={s.id} value={s.id}>
              <AccordionTrigger className="px-3">{s.title}</AccordionTrigger>
              <AccordionContent>
                <DocsPages section={s} onNavigate={() => setOpen(false)} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </SheetContent>
    </Sheet>
  );
}
