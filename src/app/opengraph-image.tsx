import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const runtime = "edge";
export const alt = `${SITE.name} — De eerlijke keuzegids voor plug-in thuisbatterijen`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(145deg, #f4efe6 0%, #ece6d8 100%)",
          color: "#111111",
          padding: "54px 62px",
          boxSizing: "border-box",
          justifyContent: "space-between",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 16,
                background: "#111111",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: 34, color: "#d4ff3a", lineHeight: 1 }}>
                ⚡
              </span>
            </div>
            <span
              style={{
                fontSize: 42,
                fontWeight: 700,
                letterSpacing: -1.2,
              }}
            >
              {SITE.name}
            </span>
          </div>
          <div
            style={{
              fontSize: 20,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: "#5a5a55",
            }}
          >
            Editie 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 68,
              lineHeight: 1.02,
              letterSpacing: -2.5,
              fontWeight: 700,
              maxWidth: "90%",
            }}
          >
            De eerlijke keuzegids voor
            <br />
            plug-in thuisbatterijen.
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#2a2a28",
              lineHeight: 1.35,
              maxWidth: "88%",
            }}
          >
            Vergelijk modellen, prijzen en prestaties in minuten in plaats van
            uren.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#5a5a55",
          }}
        >
          <span>{new URL(SITE.url).host}</span>
          <span>Onafhankelijk · Niet-gesponsord</span>
        </div>
      </div>
    ),
    size,
  );
}
