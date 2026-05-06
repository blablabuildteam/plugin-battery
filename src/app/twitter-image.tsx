import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const runtime = "edge";
export const alt = `${SITE.name} — Onafhankelijke keuzegids`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(145deg, #111111 0%, #2a2a28 100%)",
          color: "#f4efe6",
          padding: "58px 64px",
          boxSizing: "border-box",
          justifyContent: "space-between",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              background: "#d4ff3a",
              color: "#111111",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
              lineHeight: 1,
            }}
          >
            ⚡
          </div>
          <span style={{ fontSize: 42, fontWeight: 700, letterSpacing: -1.2 }}>
            {SITE.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 66,
              lineHeight: 1.03,
              letterSpacing: -2.4,
              fontWeight: 700,
              maxWidth: "92%",
            }}
          >
            Plug-in thuisbatterij kiezen
            <br />
            zonder verkooppraat.
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.35,
              color: "#ece6d8",
              maxWidth: "88%",
            }}
          >
            Reviews, vergelijkingen en ranglijsten die direct helpen bij je
            keuze.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#bcb7ae",
          }}
        >
          <span>{new URL(SITE.url).host}</span>
          <span>Voor NL huishoudens · 2026</span>
        </div>
      </div>
    ),
    size,
  );
}
