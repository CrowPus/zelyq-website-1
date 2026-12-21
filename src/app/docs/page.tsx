import type { Metadata } from "next";
import { DocView } from "@/components/docs/doc-view";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Install Zelyq, connect a model, build your first app and run it for your team.",
};

export default function DocsHome() {
  return <DocView slug="" />;
}
