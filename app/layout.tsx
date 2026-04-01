import type { Metadata } from "next";
import localFont from "next/font/local";
import { Sora } from "next/font/google";
// import AnnouncementBar from "./components/announcement-bar";
import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";
import PatternPreviewControl from "./components/pattern-preview-control";
import WhatsAppFloatingButton from "./components/whatsapp-floating-button";
import { siteContent } from "./content/site-content";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

const arponaSans = localFont({
  src: [
    { path: "./fonts/Fontspring-DEMO-arponasans-thin.otf", weight: "100", style: "normal" },
    { path: "./fonts/Fontspring-DEMO-arponasans-extralight.otf", weight: "200", style: "normal" },
    { path: "./fonts/Fontspring-DEMO-arponasans-light.otf", weight: "300", style: "normal" },
    { path: "./fonts/Fontspring-DEMO-arponasans-regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/Fontspring-DEMO-arponasans-medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/Fontspring-DEMO-arponasans-semibold.otf", weight: "600", style: "normal" },
    { path: "./fonts/Fontspring-DEMO-arponasans-bold.otf", weight: "700", style: "normal" },
    { path: "./fonts/Fontspring-DEMO-arponasans-extrabold.otf", weight: "800", style: "normal" },
  ],
  variable: "--font-arpona-sans",
});

const royalCastle = localFont({
  src: [
    { path: "./fonts/Royal-Castle-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/Royal-Castle-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/Royal-Castle-SemiBold.otf", weight: "600", style: "normal" },
    { path: "./fonts/Royal-Castle-Bold.otf", weight: "700", style: "normal" },
    { path: "./fonts/Royal-Castle-ExtraBold.otf", weight: "800", style: "normal" },
    { path: "./fonts/Royal-Castle-Black.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-royal-castle",
});

export const metadata: Metadata = {
  title: siteContent.layout.metadata.title,
  description: siteContent.layout.metadata.description,
};

const isPatternPreviewEnabled = process.env.NEXT_PUBLIC_ENABLE_PATTERN_PREVIEW === "true";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${sora.variable} ${arponaSans.variable} ${royalCastle.variable}`}
    >
      <body className="min-h-screen">
        <div className="flex min-h-screen flex-col">
          {/* <AnnouncementBar /> */}
          <SiteHeader />
          <main className="pattern-preview-main flex-1">{children}</main>
          <SiteFooter />
          {isPatternPreviewEnabled ? <PatternPreviewControl /> : null}
          <WhatsAppFloatingButton />
        </div>
      </body>
    </html>
  );
}
