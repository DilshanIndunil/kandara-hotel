import type { Metadata } from "next";
import React from "react";
import { Gilda_Display, Poppins } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/brand";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const gildaDisplay = Gilda_Display({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-gilda",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kandara-hotel.vercel.app"),
  title: {
    default: `${BRAND.name} | A Stay Worth Slowing Down For`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Discover a more thoughtful kind of hill-country sanctuary in Ella, Sri Lanka. KANDARA brings together botanical architecture, 24 calm rooms, warm hospitality, and unhurried moments.",
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} | A Stay Worth Slowing Down For`,
    description:
      "Twenty-four thoughtfully designed rooms, restorative wellness spaces, highland gardens, and genuine Sri Lankan hill-country hospitality in Ella.",
    images: [
      {
        url: "/images/hero-room-left.jpg",
        width: 1200,
        height: 900,
        alt: "KANDARA botanical hill-country sanctuary bedroom in Ella, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} | Boutique Sanctuary in Ella, Sri Lanka`,
    description:
      "Considered design, calm spaces, and genuine hospitality among the misty hills of Ella.",
    images: ["/images/hero-room-left.jpg"],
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
      className={`${gildaDisplay.variable} ${poppins.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
