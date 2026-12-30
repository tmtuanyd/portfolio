import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { VisitCounter } from "@/components/VisitCounter";
import { site } from "@/data/site";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} — ${site.role}`,
  description: site.tagline,
  openGraph: {
    type: "website",
    // The page being shared, not always the home page.
    url: "./",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${instrument.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col">
        {children}
        <VisitCounter />
      </body>
    </html>
  );
}
