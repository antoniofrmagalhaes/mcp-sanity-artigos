import type { Metadata } from "next";
import localFont from "next/font/local";
import { Outfit } from "next/font/google";
import { Suspense } from "react";
// import AnnouncementBar from "@/components/announcement-bar";
import CookieConsentBanner from "@/components/cookie-consent-banner";
import TrackingLoader from "@/components/tracking-loader.client";
import SiteFooter from "@/components/site-footer";
import SiteHeaderV2 from "@/components/site-header-v2";
import SeoJsonLd from "@/components/seo-json-ld";
import WhatsAppFloatingButtonLazy from "@/components/whatsapp-floating-button-lazy.client";
import { siteContent } from "@/content/site-content";
import {
  buildAttorneySchema,
  buildLegalServiceSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
  defaultOgImage,
  siteName,
  siteUrl,
} from "@/lib/seo";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
});

const arponaSans = localFont({
  src: [
    { path: "../src/fonts/Fontspring-DEMO-arponasans-thin.otf", weight: "100", style: "normal" },
    {
      path: "../src/fonts/Fontspring-DEMO-arponasans-extralight.otf",
      weight: "200",
      style: "normal",
    },
    { path: "../src/fonts/Fontspring-DEMO-arponasans-light.otf", weight: "300", style: "normal" },
    { path: "../src/fonts/Fontspring-DEMO-arponasans-regular.otf", weight: "400", style: "normal" },
    { path: "../src/fonts/Fontspring-DEMO-arponasans-medium.otf", weight: "500", style: "normal" },
    {
      path: "../src/fonts/Fontspring-DEMO-arponasans-semibold.otf",
      weight: "600",
      style: "normal",
    },
    { path: "../src/fonts/Fontspring-DEMO-arponasans-bold.otf", weight: "700", style: "normal" },
    {
      path: "../src/fonts/Fontspring-DEMO-arponasans-extrabold.otf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-arpona-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteContent.layout.metadata.title,
    template: "%s | Nathália Valadares",
  },
  description: siteContent.layout.metadata.description,
  applicationName: siteName,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName,
    title: siteContent.layout.metadata.title,
    description: siteContent.layout.metadata.description,
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.layout.metadata.title,
    description: siteContent.layout.metadata.description,
    images: [defaultOgImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(),
      buildAttorneySchema(),
      buildLegalServiceSchema(),
      buildWebSiteSchema(),
    ],
  };

  return (
    <html
      lang="pt-BR"
      data-pattern-preview="identidade-visual"
      data-pattern-parallax="true"
      className={`${outfit.variable} ${arponaSans.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden">
        <Suspense fallback={null}>
          <TrackingLoader />
        </Suspense>
        <SeoJsonLd data={structuredData} />
        <div className="site-shell pattern-main flex min-h-screen flex-col">
          <div className="site-shell-content flex min-h-screen flex-col">
            <SiteHeaderV2 />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <WhatsAppFloatingButtonLazy />
            <CookieConsentBanner />
          </div>
        </div>
      </body>
    </html>
  );
}
