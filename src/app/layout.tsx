import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import { Providers } from "@/components/Providers";

/**
 * Fonts are self-hosted (woff2 in ./fonts) rather than fetched from Google at
 * build time. This removes any build-time network dependency, improves
 * production performance, and keeps the build reproducible offline.
 */
const cinzel = localFont({
  variable: "--font-cinzel",
  display: "swap",
  src: [
    { path: "./fonts/Cinzel-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Cinzel-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Cinzel-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Cinzel-700.woff2", weight: "700", style: "normal" },
  ],
});

const garamond = localFont({
  variable: "--font-eb-garamond",
  display: "swap",
  src: [
    { path: "./fonts/EBGaramond-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/EBGaramond-400italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/EBGaramond-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/EBGaramond-600.woff2", weight: "600", style: "normal" },
  ],
});

const uncial = localFont({
  variable: "--font-uncial",
  display: "swap",
  src: [{ path: "./fonts/UncialAntiqua-400.woff2", weight: "400", style: "normal" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s · ${site.author}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  authors: [{ name: site.author }],
  creator: site.author,
  openGraph: {
    type: "website",
    title: site.title,
    description: site.description,
    siteName: site.title,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#101512",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={site.locale} suppressHydrationWarning>
      <body
        className={`${cinzel.variable} ${garamond.variable} ${uncial.variable} antialiased`}
      >
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
