/**
 * Real product screenshots in public/screenshots, each in a light and a dark version
 * (made from the originals in public/images: edges trimmed, converted to WebP).
 * Add a new one here with both sizes, and it can be used anywhere with <Screenshot name=…>.
 */
export const screenshots = {
  dashboard: {
    alt: "The Zelyq Apps screen: describe an app to build, with your existing apps below",
    url: "Zelyq · Apps",
    light: { w: 1912, h: 945 },
    dark: { w: 1912, h: 944 },
  },
  pipeline: {
    alt: "A Zelyq pipeline run: Approve, Set up and Deploy stages, all passed",
    url: "Zelyq · Pipelines",
    light: { w: 1914, h: 948 },
    dark: { w: 1909, h: 944 },
  },
  ops: {
    alt: "Zelyq Ops: a conversation with the DevOps agent and the plan it proposed",
    url: "Zelyq · Ops",
    light: { w: 1912, h: 941 },
    dark: { w: 1909, h: 948 },
  },
  vault: {
    alt: "Zelyq Vault: encrypted secrets, where each one is used and when it last changed",
    url: "Zelyq · Vault",
    light: { w: 1673, h: 899 },
    dark: { w: 1668, h: 897 },
  },
} as const;

export type ScreenshotName = keyof typeof screenshots;

export function screenshotSrc(name: ScreenshotName, theme: "light" | "dark"): string {
  return `/screenshots/${name}-${theme}.webp`;
}
