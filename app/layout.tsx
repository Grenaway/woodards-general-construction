import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Woodards General Construction | Erie PA Contractor",
    template: "%s | Woodards General Construction",
  },

  description:
    "Woodards General Construction provides residential and commercial construction, roofing, siding, remodeling, decks, drywall, flooring, painting, repairs, and property improvements in Erie, Pennsylvania and surrounding areas.",

  keywords: [
    "Woodards General Construction",
    "construction Erie PA",
    "contractor Erie PA",
    "general contractor Erie PA",
    "roofing Erie PA",
    "remodeling Erie PA",
    "siding Erie PA",
    "construction company Erie PA",
    "residential construction Erie PA",
    "commercial construction Erie PA",
    "home repairs Erie PA",
    "property improvements Erie PA",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />

        <main>
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}