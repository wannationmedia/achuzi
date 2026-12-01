import type { Metadata, Viewport } from "next";
import "@fontsource/orbitron/500.css";
import "@fontsource/orbitron/600.css";
import "@fontsource/orbitron/700.css";
import "@fontsource/orbitron/800.css";
import "@fontsource/orbitron/900.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "./globals.css";
import { AccessSheet } from "@/components/AccessSheet";
import { PREFS_BOOT_SCRIPT } from "@/lib/prefs-boot";

export const metadata: Metadata = {
  metadataBase: new URL("https://achuzi.wannation.africa"),
  title: "ACHUZI#1 — Your Tomorrow Companion",
  description:
    "ACHUZI#1 is WANNATION HOLDINGS' Afrofuturist AI companion — civic guidance, health, work, learning, creativity, capital, culture and safety in your own language, from Venda to the world.",
  applicationName: "ACHUZI#1",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ACHUZI#1",
  },
  openGraph: {
    title: "ACHUZI#1 — Your Tomorrow Companion",
    description:
      "Afrofuturist AI companion from WANNATION HOLDINGS. From Venda to the world.",
    images: ["/brand/anubis-hero.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/brand/anubis-hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#060407",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFS_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-void text-ink">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <noscript>
          <p style={{ padding: 24, color: "#f6efe2" }}>ACHUZI#1 needs JavaScript switched on.</p>
        </noscript>
        {children}
        <AccessSheet />
        <div className="vignette" aria-hidden />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
