import { ImageResponse } from "next/og"
import { loadInterBold } from "@/lib/og-fonts"

// Brand colors mirrored from src/app/globals.css (Kit 19: Gold on Deep Navy).
const BRAND_DARK_BG = "#050f2a"
const BRAND_PRIMARY = "#e5d1b3"
const BRAND_HEADING = "#f5f5f5"
const BRAND_MUTED = "#8d9fb8"

export const alt = "Wilburn Pacific Company"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image() {
  const interBold = await loadInterBold()

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          backgroundColor: BRAND_DARK_BG,
          padding: "80px",
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            color: BRAND_PRIMARY,
            fontSize: 28,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            marginBottom: 28,
          }}
        >
          Wilburn Pacific Company
        </div>
        <div
          style={{
            color: BRAND_HEADING,
            fontSize: 72,
            lineHeight: 1.1,
            fontWeight: 700,
            marginBottom: 32,
            maxWidth: 960,
          }}
        >
          Research, Engineering &amp; Technology.
        </div>
        <div style={{ color: BRAND_MUTED, fontSize: 28, letterSpacing: "0.08em" }}>
          Independent Software Publishing · Walla Walla, WA
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Inter", data: interBold, style: "normal", weight: 700 }],
    },
  )
}
