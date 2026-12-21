import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

/**
 * The picture shown when a link to the app is shared (social posts, chats). Drawn from the
 * app's name and description; a page can have its own by adding opengraph-image.tsx next to it.
 */
export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: 80,
        background: "radial-gradient(circle at 80% 0%, #0b3a8f 0%, #111318 58%)",
        color: "#f2f5f7",
      }}
    >
      <div style={{ fontSize: 30, color: "#5aa9ff", letterSpacing: 4 }}>OPEN SOURCE · SELF-HOSTED</div>
      <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, marginTop: 16 }}>{siteConfig.name}</div>
      <div style={{ fontSize: 36, marginTop: 16, color: "#a8b3bd", maxWidth: 950 }}>{siteConfig.tagline}</div>
    </div>,
    size,
  );
}
