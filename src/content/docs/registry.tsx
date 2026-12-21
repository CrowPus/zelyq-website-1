import type { ComponentType } from "react";
import { ArchitectureDoc } from "@/content/docs/architecture";
import { FirstAppDoc } from "@/content/docs/first-app";
import { InstallationDoc } from "@/content/docs/installation";
import { IntroductionDoc } from "@/content/docs/introduction";
import { ModelsDoc } from "@/content/docs/models";
import { SecurityDoc } from "@/content/docs/security";
import { SelfHostingDoc } from "@/content/docs/self-hosting";

/** Which component renders each docs slug (see docs-nav.ts for titles and order). */
export const docComponents: Record<string, ComponentType> = {
  "": IntroductionDoc,
  installation: InstallationDoc,
  "first-app": FirstAppDoc,
  models: ModelsDoc,
  "self-hosting": SelfHostingDoc,
  architecture: ArchitectureDoc,
  security: SecurityDoc,
};
