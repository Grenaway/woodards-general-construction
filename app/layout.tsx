
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default:
      "Woodards General Construction | Roofing & Remodeling Erie PA",
    template: "%s | Woodards General Construction",
  },

  description:
    "Woodards General Construction is a locally owned Erie, PA contractor offering roofing, siding, interior remodeling, kitchen and bathroom renovations, and snow removal. Request a free estimate.",

  keywords: [
    "Woodards General Construction",
    "Michael Woodard",
    "general contractor Erie PA",
    "construction company Erie PA",
    "roofing Erie PA",
    "roof repair Erie PA",
    "siding contractor Erie PA",
    "interior remodeling Erie PA",
    "kitchen remodeling Erie PA",
    "bathroom remodeling Erie PA",
    "home renovations Erie PA",
    "snow removal Erie PA",
  ],

  openGraph: {
    title: "Woodards General Construction | Erie, PA",
    description:
      "Locally owned construction services including roofing, siding, remodeling, and snow removal. Proudly serving Erie and surrounding communities.",
    siteName: "Woodards General Construction",
    locale: "en_US",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
