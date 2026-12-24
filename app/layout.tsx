import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, Caveat } from "next/font/google";
import { StatsProvider } from "@/components/LiveStats";
import { site } from "@/lib/content";
import { getStats } from "@/lib/stats";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
});

const sans = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const script = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-script",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://baanipreetkaur.com"),
  title: {
    default: `${site.name} | Fashion, Travel & Life in Canada`,
    template: `%s | ${site.name}`,
  },
  description:
    "Baanipreet Kaur is a fashion blogger, stylist and YouTuber in Canada, sharing outfits, family life and travel vlogs from India to Canada.",
  keywords: [
    "Baanipreet Kaur",
    "fashion blogger",
    "travel vlogger",
    "Canada vlogger",
    "fashion",
    "India",
    "Canada",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} | Fashion, Travel & Life in Canada`,
    description: site.tagline,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Fashion, Travel & Life in Canada`,
    description: site.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#faf4ea",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const stats = await getStats();
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${script.variable}`}
    >
      <body className="grain antialiased">
        <StatsProvider initial={stats}>{children}</StatsProvider>
      </body>
    </html>
  );
}
