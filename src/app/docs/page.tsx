import type { Metadata } from "next";
import { DocsHome } from "@/components/docs/docs-home";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Learn how to build apps with Zelyq, keep their secrets safe, ship them to your own machines and host Zelyq yourself.",
  // Docs exist only in English, so each page has one address and no translations to list.
  alternates: { canonical: "/docs" },
};

export default function Page() {
  return <DocsHome />;
}
