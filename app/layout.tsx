import type { Metadata } from "next";
import { Caveat, Outfit } from "next/font/google";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import JsonLd from "@/components/JsonLd";
import Nav from "@/components/Nav";
import WhatsAppButton from "@/components/WhatsAppButton";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL, site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Website & App Developers in Nairobi, Kenya | PragDev",
    template: "%s | PragDev",
  },
  description:
    "PragDev is a website and app developer in Nairobi, serving Kenya and Africa with fast, SEO-ready websites, web apps and mobile apps. Book a free consultation.",
  applicationName: site.name,
  openGraph: {
    title: "Website & App Developers in Nairobi, Kenya | PragDev",
    description: site.summary,
    url: "/",
    siteName: site.name,
    locale: "en_KE",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  // Search Console HTML-tag verification (content="..." value). Keep it in
  // place: removing it makes Search Console drop the verification.
  verification: {
    google:
      process.env.NEXT_PUBLIC_GSC_VERIFICATION ??
      "0nMIM81RpEu0bME7cTkSICvLjy6fK4AFJz-XJpVZtsY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${caveat.variable} font-body bg-ink text-cream antialiased overflow-x-hidden`}
      >
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        <Nav />
        {children}
        <Footer />
        <WhatsAppButton />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
