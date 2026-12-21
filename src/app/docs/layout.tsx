import { DocsMobileNav } from "@/components/docs/docs-mobile-nav";
import { DocsSearch, DocsSearchButton } from "@/components/docs/docs-search";
import { DocsTabs } from "@/components/docs/docs-sidebar";
import { baseMetadata, SiteShell, siteViewport } from "@/components/site-shell";
import "../globals.css";

export const metadata = baseMetadata("en");
export const viewport = siteViewport;

/** The docs are English-only, so they have their own root, without the language switcher. */
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell lang="en" translatable={false}>
      <div className="sticky top-16 z-30 border-b bg-background/95 backdrop-blur-md">
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7">
          <div className="hidden min-w-0 flex-1 lg:flex">
            <DocsTabs />
          </div>
          <DocsMobileNav />
          <DocsSearchButton />
        </div>
      </div>
      {children}
      <DocsSearch />
    </SiteShell>
  );
}
