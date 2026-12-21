/**
 * The site's name, words and address, in one place: page titles, social previews, the
 * sitemap and the manifest all read them from here.
 */
export const siteConfig = {
  name: "Zelyq",
  tagline: "The open-source developer platform for building, securing and shipping apps.",
  description:
    "Zelyq is the open-source, self-hosted developer platform: an AI agent builds your app in real files, then Vault, Pipelines and Deployments secure and ship it on your own machines. Bring your own model. No telemetry.",
  /** Where the site is served. Set NEXT_PUBLIC_SITE_URL when it has its own address. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, ""),
  locale: "en_US",
  links: {
    github: "https://github.com/CrowPus/Zelyq",
    issues: "https://github.com/CrowPus/Zelyq/issues",
    discussions: "https://github.com/CrowPus/Zelyq/discussions",
    docs: "/docs",
    contributing: "https://github.com/CrowPus/Zelyq/blob/main/CONTRIBUTING.md",
    security: "https://github.com/CrowPus/Zelyq/blob/main/SECURITY.md",
    license: "https://github.com/CrowPus/Zelyq/blob/main/LICENSE",
    demo: "https://zelyq.com",
    cloud: "https://app.zelyq.dev",
    /** Opens the cloud app, which sends signed-out visitors to Zelyq Accounts to sign in. */
    signIn: "https://app.zelyq.dev",
    signUp: "https://accounts.zelyq.dev/signup",
    releases: "https://github.com/CrowPus/Zelyq/releases",
    releasesFeed: "https://github.com/CrowPus/Zelyq/releases.atom",
    changelogFile: "https://github.com/CrowPus/Zelyq/blob/main/CHANGELOG.md",
    roadmapFile: "https://github.com/CrowPus/Zelyq/blob/main/docs/roadmap.md",
    licensing: "https://github.com/CrowPus/Zelyq/blob/main/LICENSING.md",
    cla: "https://github.com/CrowPus/Zelyq/blob/main/CLA.md",
    codeOfConduct: "https://github.com/CrowPus/Zelyq/blob/main/CODE_OF_CONDUCT.md",
    reportVulnerability: "https://github.com/CrowPus/Zelyq/security/advisories/new",
    licenseEmail: "support@dee-empire.com",
  },
} as const;
