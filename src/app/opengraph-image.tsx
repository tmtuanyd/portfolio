import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}, ${site.role}. ${site.yearsOfWork}.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ASSETS = join(process.cwd(), "src/assets");

/** The card shown when the site's link is shared: the first screen, with the waves as a picture. */
export default async function OpengraphImage() {
  const [regular, semiBold, waves] = await Promise.all([
    readFile(join(ASSETS, "fonts/Geist-Regular.ttf")),
    readFile(join(ASSETS, "fonts/Geist-SemiBold.ttf")),
    readFile(join(ASSETS, "link-preview.jpg"), "base64"),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", color: "#14130f", fontFamily: "Geist" }}>
        <img
          src={`data:image/jpeg;base64,${waves}`}
          alt=""
          width={size.width}
          height={size.height}
          style={{ position: "absolute", top: 0, left: 0 }}
        />
        <div style={{ display: "flex", flexDirection: "column", padding: "52px 64px" }}>
          <div style={{ fontSize: 132, fontWeight: 600, letterSpacing: -7, lineHeight: 1 }}>{site.name}</div>
          <div style={{ marginTop: 8, fontSize: 58, fontWeight: 600, letterSpacing: -2, lineHeight: 1.1 }}>
            {site.role}
          </div>
          <div style={{ marginTop: 18, fontSize: 34, lineHeight: 1.3 }}>{site.yearsOfWork}</div>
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
