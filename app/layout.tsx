import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { CurrencyProvider } from "@/lib/currency";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";
import { CartDrawer } from "@/components/CartDrawer";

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
    default: "VYNMXVYPR — Apparel for the signal-lost",
    template: "%s — VYNMXVYPR",
  },
  description:
    "VYNMXVYPR is a dark, tech-forward streetwear label. Limited apparel drops screened by hand and broadcast on lost frequencies.",
  keywords: [
    "VYNMXVYPR",
    "dark streetwear",
    "techwear",
    "psychedelic apparel",
    "limited drops",
  ],
  openGraph: {
    title: "VYNMXVYPR — Apparel for the signal-lost",
    description:
      "Dark, tech-forward streetwear. Limited drops on lost frequencies.",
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
        <CurrencyProvider>
          <CartProvider>
            <Cursor />
            <Nav />
            <CartDrawer />
            <main className="relative">{children}</main>
            <Footer />
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
