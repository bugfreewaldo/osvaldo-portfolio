import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

// Home-screen icon: the header's terminal mark (">_") in white on near-black.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#18181b",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="112" height="112" viewBox="0 0 24 24" fill="none" stroke="#fafafa" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="5 7 11 12 5 17" />
          <line x1="13" y1="17.5" x2="19.5" y2="17.5" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
