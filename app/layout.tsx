import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_DESCRIPTION =
  "AB² Lawncare & Landscape — professional, faith-driven lawn care and landscaping in Wichita Falls, TX. Family-owned by twin brothers Anthony & Andrei Basilio. Free estimates.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ab2lawncare.com"),
  title: {
    default: "AB² Lawncare & Landscape | Wichita Falls, TX",
    template: "%s | AB² Lawncare & Landscape",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "lawn care Wichita Falls",
    "landscaping Wichita Falls TX",
    "mowing",
    "sod installation",
    "yard cleanup",
    "AB2 Lawncare",
    "Basilio",
  ],
  openGraph: {
    title: "AB² Lawncare & Landscape | Wichita Falls, TX",
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "en_US",
    siteName: "AB² Lawncare & Landscape",
  },
  twitter: {
    card: "summary_large_image",
    title: "AB² Lawncare & Landscape",
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
