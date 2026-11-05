import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://wilburnpacific.com"),
  title: {
    default: "Wilburn Pacific Company | Research, Engineering & Technology",
    template: "%s | Wilburn Pacific Company",
  },
  description:
    "Independent software publishing and applied technology company. Building local-first software systems for autonomous work, deterministic verification, and sovereign computing.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Wilburn Pacific Company",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Wilburn Pacific Company",
  url: "https://wilburnpacific.com",
  logo: "https://wilburnpacific.com/logo-lockup.svg",
  description:
    "Independent software publishing and applied technology company headquartered in Walla Walla, Washington.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Walla Walla",
    addressRegion: "WA",
    addressCountry: "US",
  },
  sameAs: ["https://jelby.ai", "https://spamblaster.org", "https://sortrs.com"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans min-h-screen bg-background text-foreground antialiased selection:bg-primary selection:text-primary-foreground flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
