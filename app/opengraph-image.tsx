import { ImageResponse } from "next/og";

// OGP画像（1200×630）。日本語フォントを同梱せずに済むよう英字で構成
export const alt = "NEST301 北浜 - 北浜駅徒歩5分・1〜9名の貸切レンタルスペース";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #f6f3ec 0%, #f1e6d8 55%, #e3ece7 100%)",
          color: "#1f2421",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#9c6b3f" }}>RENTAL SPACE · OSAKA</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 120, fontWeight: 700, letterSpacing: 4 }}>NEST301</div>
          <div style={{ display: "flex", fontSize: 54, color: "#2e5a4c", marginTop: 4 }}>KITAHAMA</div>
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 30, color: "#4a524d" }}>
          <span>5 min walk from Kitahama Sta.</span>
          <span>·</span>
          <span>1–9 people · 19 m²</span>
          <span>·</span>
          <span style={{ color: "#2e5a4c", fontWeight: 700 }}>Rated 4.9 / 5 (328)</span>
        </div>
      </div>
    ),
    size,
  );
}
