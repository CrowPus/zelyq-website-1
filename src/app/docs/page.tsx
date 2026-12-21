import type { Metadata } from "next";
import { DocView } from "@/components/docs/doc-view";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Install Zelyq, connect a model, build your first app and run it for your team.",
  // Docs exist only in English, so each page has one address and no translations to list.
  alternates: { canonical: "/docs" },
};

export default function DocsHome() {
  return <DocView slug="" />;
}
