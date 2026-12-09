import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The site's light-theme tokens (globals.css); CSS variables do not work in ImageResponse. */
const color = {
  bg: "#fafaf7",
  ink: "#111317",
  inkSoft: "#3d434b",
  inkFaint: "#646b75",
  accent: "#1d4ed8",
  accentDim: "rgba(29, 78, 216, 0.1)",
  line: "rgba(17, 19, 23, 0.14)",
};

const FONT_DIR = join(process.cwd(), "src/assets/fonts");
const CARD_METRICS = site.metrics.slice(0, 3);

/** The card shown when the site's link is shared: text only, so previews do not crop the portrait. */
export default async function OpengraphImage() {
  const [regular, semiBold] = await Promise.all([
    readFile(join(FONT_DIR, "Geist-Regular.ttf")),
    readFile(join(FONT_DIR, "Geist-SemiBold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 80px",
          background: color.bg,
          color: color.ink,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              padding: "8px 20px",
              borderRadius: 999,
              background: color.accentDim,
              color: color.accent,
              fontSize: 24,
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                background: color.accent,
                marginRight: 12,
              }}
            />
            {site.availability}
          </div>

          <div
            style={{
              marginTop: 28,
              fontSize: 100,
              fontWeight: 600,
              letterSpacing: -4,
              lineHeight: 1,
            }}
          >
            {site.name}
          </div>
          <div style={{ marginTop: 14, fontSize: 46, fontWeight: 600, color: color.accent }}>
            {site.role}
          </div>
          <div
            style={{
              marginTop: 20,
              maxWidth: 980,
              fontSize: 29,
              lineHeight: 1.4,
              color: color.inkSoft,
            }}
          >
            {site.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            borderTop: `2px solid ${color.line}`,
            paddingTop: 24,
          }}
        >
          {CARD_METRICS.map((metric) => (
            <div
              key={metric.label}
              style={{ display: "flex", flexDirection: "column", width: 346, paddingRight: 28 }}
            >
              <div style={{ fontSize: 42, fontWeight: 600 }}>{metric.value}</div>
              <div style={{ marginTop: 4, fontSize: 21, lineHeight: 1.3, color: color.inkFaint }}>
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: regular, style: "normal", weight: 400 },
        { name: "Geist", data: semiBold, style: "normal", weight: 600 },
      ],
    },
  );
}
