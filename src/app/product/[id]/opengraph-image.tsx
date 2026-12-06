import { ImageResponse } from "next/og";
import { Perk, og, ogFonts, ogSize, publicImage, siteHost } from "@/lib/og";
import { discountOf, formatPrice, getProduct, shopProducts } from "@/lib/shop";

export const alt = "Hoorayeen product preview";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return shopProducts.map((p) => ({ id: p.id }));
}

const logo = await publicImage("images/logo-full.png");

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id) ?? shopProducts[0];
  const photo = await publicImage(product.colours[0].image.replace(/^\//, ""));
  const discount = discountOf(product);
  const colours = product.colours.length;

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
        <div style={{ display: "flex", position: "relative", width: 470, background: og.cream }}>
          <img
            src={photo}
            alt=""
            width={390}
            height={560}
            style={{
              position: "absolute",
              left: 48,
              top: 35,
              objectFit: "cover",
              objectPosition: "top",
              borderRadius: "195px 195px 16px 16px",
              border: `6px solid ${og.ivory}`,
            }}
          />
          {discount > 0 && (
            <div
              style={{
                position: "absolute",
                left: 30,
                top: 210,
                display: "flex",
                padding: "10px 18px",
                borderRadius: 6,
                background: og.ink,
                color: og.goldSoft,
                fontSize: 26,
                fontWeight: 600,
              }}
            >
              {`−${discount}%`}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            padding: "52px 64px 50px 64px",
          }}
        >
          <img src={logo} alt="" width={150} height={88} />

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 20,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: og.muted,
              }}
            >
              {`${product.category}${colours > 1 ? ` · ${colours} colours` : ""}`}
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: "Serif",
                fontSize: product.name.length > 16 ? 70 : 84,
                lineHeight: 1.02,
                letterSpacing: -1,
              }}
            >
              {product.name}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 22 }}>
              <div style={{ fontSize: 56, fontWeight: 600, color: og.wine }}>
                {formatPrice(product.price)}
              </div>
              {product.compareAt && (
                <div
                  style={{
                    fontSize: 30,
                    color: og.muted,
                    textDecoration: "line-through",
                  }}
                >
                  {formatPrice(product.compareAt)}
                </div>
              )}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", gap: 10 }}>
              <Perk>Free delivery</Perk>
              <Perk>Cash on delivery</Perk>
            </div>
            <div style={{ fontSize: 22, fontWeight: 600, color: og.wine }}>{siteHost}</div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: ogFonts },
  );
}
