import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { siteConfig } from "@/lib/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // Load Anton (the display face) so the OG card echoes the logotype. Satori
  // supports woff (not woff2), so we use the .woff Fontsource ships.
  const anton = await readFile(
    join(
      process.cwd(),
      "node_modules/@fontsource/anton/files/anton-latin-400-normal.woff",
    ),
  );

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#111111",
          color: "#f7f4ef",
          padding: "70px 80px",
          fontFamily: "Anton",
          textTransform: "uppercase",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 30,
            letterSpacing: 2,
            color: "rgba(247,244,239,0.6)",
          }}
        >
          <div style={{ display: "flex" }}>apar.studio</div>
          <div style={{ display: "flex" }}>Est. New York</div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", lineHeight: 0.8 }}>
          <div style={{ display: "flex", fontSize: 360, color: "#ed3a24" }}>
            APAR
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 46, letterSpacing: 1 }}>
          Brand · Strategy · Marketing
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Anton", data: anton, style: "normal", weight: 400 }],
    },
  );
}
