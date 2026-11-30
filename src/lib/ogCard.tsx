import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

type Font = { name: string; data: Buffer; weight: 400 | 600; style: "normal" };

// Geist is bundled (OFL) so cards match the site. If the files cannot be read
// the card still renders in the default font instead of failing.
async function loadFonts(): Promise<Font[] | undefined> {
  try {
    const dir = join(process.cwd(), "src/assets");
    const [regular, semibold, mono] = await Promise.all([
      readFile(join(dir, "Geist-Regular.ttf")),
      readFile(join(dir, "Geist-SemiBold.ttf")),
      readFile(join(dir, "GeistMono-SemiBold.ttf")),
    ]);
    return [
      { name: "Geist", data: regular, weight: 400, style: "normal" },
      { name: "Geist", data: semibold, weight: 600, style: "normal" },
      { name: "Geist Mono", data: mono, weight: 600, style: "normal" },
    ];
  } catch {
    return undefined;
  }
}

/** Social share card in the site's neutral design. */
export async function ogCard({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  const fonts = await loadFonts();
  const titleSize = title.length > 70 ? 50 : title.length > 44 ? 58 : 68;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px 56px",
          background: "#ffffff",
          color: "#09090b",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 12,
              background: "#18181b",
              color: "#fafafa",
              fontFamily: "Geist Mono",
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            {">_"}
          </div>
          <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 30, fontWeight: 600, letterSpacing: -1 }}>
            waldo<span style={{ color: "#a1a1aa" }}>_</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
          {eyebrow && (
            <div
              style={{
                display: "flex",
                padding: "8px 18px",
                borderRadius: 999,
                background: "#f4f4f5",
                color: "#3f3f46",
                fontSize: 22,
                fontWeight: 600,
              }}
            >
              {eyebrow}
            </div>
          )}
          <div
            style={{
              display: "flex",
              maxWidth: 1020,
              fontSize: titleSize,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div style={{ display: "flex", maxWidth: 960, fontSize: 28, lineHeight: 1.35, color: "#52525b" }}>{subtitle}</div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: "1px solid #e4e4e7",
            fontSize: 24,
            color: "#71717a",
          }}
        >
          <span>Osvaldo Restrepo</span>
          <span>osvaldorestrepo.dev</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts }
  );
}
