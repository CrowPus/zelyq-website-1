"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { splitLocale } from "@/i18n/config";
import { systemText } from "@/i18n/system-text";

/** A page that failed shows this instead of a blank screen, with a way to try again. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const s = systemText(splitLocale(usePathname() ?? "/").lang);
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="flex min-h-[60dvh] flex-col items-start justify-center gap-4 px-5 py-20 sm:px-10 lg:px-14">
      <h1 className="text-4xl font-semibold">{s.errorTitle}</h1>
      <p className="max-w-md text-muted-foreground">{s.errorBody}</p>
      <Button size="lg" className="mt-2" onClick={reset}>
        {s.retry}
      </Button>
    </div>
  );
}
