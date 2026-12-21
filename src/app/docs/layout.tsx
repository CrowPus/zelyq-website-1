import { DocsMobileNav } from "@/components/docs/docs-mobile-nav";
import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { baseMetadata, SiteShell, siteViewport } from "@/components/site-shell";
import "../globals.css";

export const metadata = baseMetadata("en");
export const viewport = siteViewport;

/** The docs are English-only, so they have their own root, without the language switcher. */
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell lang="en" translatable={false}>
      <div className="grid lg:grid-cols-[240px_1fr] lg:divide-x">
        <aside className="hidden lg:block">
          <div className="sticky top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto px-6 py-10">
            <DocsSidebar />
          </div>
        </aside>
        <div className="min-w-0 px-5 pt-8 pb-20 sm:px-10 lg:px-14 lg:pt-14">
          <div className="mb-8 lg:hidden">
            <DocsMobileNav />
          </div>
          {children}
        </div>
      </div>
    </SiteShell>
  );
}
