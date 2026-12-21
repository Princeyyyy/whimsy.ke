import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  const buffer = readFileSync(path.join(process.cwd(), "public", "brand", "whimsy-favicon.jpg"));
  const dataUrl = `data:image/jpeg;base64,${buffer.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        borderRadius: "40px",
        overflow: "hidden",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dataUrl} alt="Whimsy.KE" width={180} height={180} style={{ objectFit: "cover" }} />
    </div>,
    { ...size },
  );
}
