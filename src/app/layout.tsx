import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CartProvider } from "@/components/cart/cart-provider";
import { ChatProvider } from "@/components/chat/chat-provider";
import { ChatWidget } from "@/components/chat/chat-widget";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_URL, site } from "@/lib/site";
import "./globals.css";

const display = DM_Serif_Display({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = DM_Sans({
  variable: "--font-body-face",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hoorayeen — Elegance in Modesty",
    template: "%s · Hoorayeen",
  },
  description: site.description,
  keywords: [
    "Hoorayeen",
    "modest wear Dhaka",
    "abaya Bangladesh",
    "kaftan Dhaka",
    "custom modest dresses",
    "hijab Bangladesh",
    "Eid gifts Dhaka",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: site.name,
    title: "Hoorayeen — Elegance in Modesty",
    description: site.description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Hoorayeen — elegance in modesty. The Azure Abaya on a mannequin beside the Hoorayeen wordmark.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hoorayeen — Elegance in Modesty",
    description: site.description,
    images: ["/og.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#6e1f2a",
  colorScheme: "light",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-full.png`,
  description: site.description,
  sameAs: [site.facebook, site.instagram],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body
        id="top"
        className="flex min-h-full flex-col bg-ivory pb-[calc(60px+env(safe-area-inset-bottom))] text-ink lg:pb-0"
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <CartProvider>
          <ChatProvider>
            <a href="#main" className="skip-link">
              Skip to content
            </a>
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
            <MobileBottomNav />
            <CartDrawer />
            <ChatWidget />
          </ChatProvider>
        </CartProvider>
      </body>
    </html>
  );
}
