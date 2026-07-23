import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { CurrencyProvider } from "@/lib/currency";
import { BrandProvider } from "@/lib/brand";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";
import { CartDrawer } from "@/components/CartDrawer";
import { ScrollProgress } from "@/components/ScrollProgress";

const mono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const display = Space_Grotesk({
  weight: ["500", "700"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vynmxvypr.example"),
  title: {
    default: "SIGNAL-LOST — VYPR × VYNM",
    template: "%s — SIGNAL-LOST",
  },
  description:
    "SIGNAL-LOST is the house over two apparel labels — VYPR (menswear, The Strike) and VYNM (womenswear, The Lure). Dark ink, serpent-led, screened and stitched in limited drops.",
  keywords: [
    "SIGNAL-LOST",
    "VYPR",
    "VYNM",
    "dark streetwear",
    "ink tattoo apparel",
    "limited drops",
  ],
  openGraph: {
    title: "SIGNAL-LOST — VYPR × VYNM",
    description:
      "One house, two labels. Dark ink streetwear in limited drops.",
    type: "website",
  },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml," +
          encodeURIComponent(
            `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><rect width='48' height='48' fill='#0a0a0b'/><circle cx='24' cy='24' r='4.5' fill='#a855f7'/><path d='M8 24C8 24 15 15 24 15C33 15 40 24 40 24C40 24 33 33 24 33C15 33 8 24 8 24Z' stroke='#a855f7' stroke-width='2' fill='none'/></svg>`
          ),
        type: "image/svg+xml",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${mono.variable} ${display.variable}`}>
      <body className="grain scanlines vignette min-h-screen bg-void text-bone">
        <BrandProvider>
          <CurrencyProvider>
            <CartProvider>
            <Cursor />
            <ScrollProgress />
            <Nav />
            <CartDrawer />
            <main className="relative">{children}</main>
            <Footer />
            </CartProvider>
          </CurrencyProvider>
        </BrandProvider>
      </body>
    </html>
  );
}
