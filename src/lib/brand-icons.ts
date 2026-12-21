import {
  siExpo,
  siFastapi,
  siNestjs,
  siNextdotjs,
  siReact,
  siVite,
  siBitbucket,
  siClaude,
  siCloudflare,
  siCursor,
  siDeepseek,
  siDiscord,
  siFigma,
  siGithub,
  siGitlab,
  siGooglegemini,
  siJira,
  siLinear,
  siMistralai,
  siModelcontextprotocol,
  siNetlify,
  siOllama,
  siOpenrouter,
  siResend,
  siSentry,
  siStripe,
  siSupabase,
  siTelegram,
  siVercel,
  siVllm,
} from "simple-icons";

/**
 * Brand marks from Simple Icons (CC0), keyed by our slugs. A brand that isn't here
 * (Slack asked Simple Icons to remove theirs) falls back to a lettermark, or to an SVG
 * placed in public/integrations/<slug>.svg.
 */
export type BrandIcon = { path: string; hex: string };

export const brandIcons: Record<string, BrandIcon> = {
  github: siGithub,
  gitlab: siGitlab,
  bitbucket: siBitbucket,
  supabase: siSupabase,
  figma: siFigma,
  stripe: siStripe,
  resend: siResend,
  sentry: siSentry,
  cloudflare: siCloudflare,
  vercel: siVercel,
  netlify: { path: siNetlify.path, hex: "00C7B7" },
  linear: siLinear,
  jira: siJira,
  telegram: siTelegram,
  discord: siDiscord,
  claude: siClaude,
  cursor: siCursor,
  gemini: siGooglegemini,
  mcp: siModelcontextprotocol,
  deepseek: siDeepseek,
  mistral: siMistralai,
  openrouter: siOpenrouter,
  ollama: siOllama,
  vllm: siVllm,
  // The stacks an app can start from (the hero's composer).
  react: siReact,
  vite: siVite,
  nextjs: siNextdotjs,
  expo: siExpo,
  fastapi: siFastapi,
  nestjs: siNestjs,
};

/** Relative luminance (0 black … 1 white) of a 6-digit hex colour, without "#". */
export function luminance(hex: string): number {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * The colour to draw a brand mark in. Near-black brands (GitHub, Vercel, Resend…) use the
 * text colour instead, so they stay visible in dark mode.
 */
export function brandFill(hex: string): string {
  return luminance(hex) < 0.05 ? "currentColor" : `#${hex}`;
}
