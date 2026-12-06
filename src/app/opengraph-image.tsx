import { ImageResponse } from "next/og";
import { Perk, og, ogFonts, ogSize, publicImage, siteHost } from "@/lib/og";

export const alt =
  "Hoorayeen — modest wear from Dhaka. Shimmer abayas, printed kaftans and checks with free delivery and cash on delivery.";
export const size = ogSize;
export const contentType = "image/png";

const [logo, hero, second] = await Promise.all([
  publicImage("images/logo-full.png"),
  publicImage("images/shimmer-azure.jpg"),
  publicImage("images/shop/jade-garden.jpg"),
]);

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: og.ivory,
          fontFamily: "Sans",
          color: og.ink,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 660,
            padding: "52px 40px 50px 72px",
          }}
        >
          <img src={logo} alt="" width={190} height={111} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 20,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: og.wine,
              }}
            >
              Modest wear · Dhaka
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 14,
                fontFamily: "Serif",
                fontSize: 80,
                lineHeight: 1,
                letterSpacing: -1,
              }}
            >
              <span>Elegance in</span>
              <span style={{ fontStyle: "italic", color: og.wine }}>modesty.</span>
            </div>
            <div style={{ marginTop: 18, fontSize: 24, color: og.muted }}>
              Shimmer abayas, printed kaftans and checks.
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", gap: 10 }}>
              <Perk>Free delivery</Perk>
              <Perk>Cash on delivery</Perk>
            </div>
            <div style={{ fontSize: 22, fontWeight: 600, color: og.wine }}>{siteHost}</div>
          </div>
        </div>

        <div style={{ display: "flex", position: "relative", flex: 1, background: og.cream }}>
          <img
            src={hero}
            alt=""
            width={380}
            height={540}
            style={{
              position: "absolute",
              right: 48,
              top: 45,
              objectFit: "cover",
              objectPosition: "top",
              borderRadius: "190px 190px 16px 16px",
              border: `6px solid ${og.ivory}`,
            }}
          />
          <img
            src={second}
            alt=""
            width={170}
            height={230}
            style={{
              position: "absolute",
              left: 28,
              bottom: 36,
              objectFit: "cover",
              objectPosition: "top",
              borderRadius: "85px 85px 12px 12px",
              border: `6px solid ${og.ivory}`,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 30,
              top: 30,
              display: "flex",
              padding: "8px 16px",
              borderRadius: 6,
              background: og.wine,
              color: og.ivory,
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            New in
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: ogFonts },
  );
}
