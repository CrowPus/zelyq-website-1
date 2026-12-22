import type { NextConfig } from "next";

/**
 * Zelyq runs `next dev` for the preview and passes the port and address on the command line;
 * nothing here needs to know them.
 */
const nextConfig: NextConfig = {
  // Links and router.push are checked against the routes that exist (src/app), at build time.
  typedRoutes: true,
  // The image (Dockerfile) runs the self-contained server Next builds into .next/standalone.
  output: "standalone",
  // The docs MCP server (/mcp) reads the docs pages while it runs: they go into the image with it.
  outputFileTracingIncludes: { "/mcp": ["./src/content/docs/**/*"] },
  poweredByHeader: false,
  // The preview shows the app as people will see it, without Next's dev badge in a corner.
  devIndicators: false,
  // The preview is opened at 127.0.0.1; without this, Next blocks its live-reload
  // connection and the page keeps showing stale styles until a restart.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  images: {
    // Pictures from other sites go through next/image only from hosts listed here, e.g.
    // { protocol: "https", hostname: "images.unsplash.com" }.
    remotePatterns: [],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // No X-Frame-Options / frame-ancestors: Zelyq shows the preview in a frame.
        ],
      },
    ];
  },
};

export default nextConfig;
