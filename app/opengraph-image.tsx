import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "NOAH Official — Pop-Rock Indonesia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(200,16,46,0.30), transparent 60%), linear-gradient(180deg, #0B0B0C 0%, #111214 100%)",
          color: "#FAF4F2",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              fontSize: 18,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "rgba(250,244,242,0.65)",
              display: "flex",
            }}
          >
            Official · Pop-Rock Indonesia · est. 2000
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 16,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(250,244,242,0.7)",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: "#C8102E",
                display: "flex",
              }}
            />
            noah-band.com
          </div>
        </div>

        {/* Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              fontSize: 280,
              fontWeight: 900,
              lineHeight: 0.86,
              letterSpacing: "-0.04em",
              color: "#FAF4F2",
              display: "flex",
            }}
          >
            NOAH
          </div>
          <div
            style={{
              fontSize: 32,
              lineHeight: 1.4,
              maxWidth: 880,
              color: "rgba(250,244,242,0.8)",
              display: "flex",
            }}
          >
            Dari Bandung ke panggung dunia. Diskografi, tur, komunitas Sahabat NOAH, dan
            merchandise resmi.
          </div>
        </div>

        {/* Bottom rule */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "rgba(250,244,242,0.5)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 56,
                height: 2,
                background: "#C8102E",
                display: "flex",
              }}
            />
            Cerita Band · Diskografi · Tur · Sahabat
          </div>
          <div style={{ display: "flex" }}>© NOAH Official</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
