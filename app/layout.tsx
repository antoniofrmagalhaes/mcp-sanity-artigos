import type { Metadata } from "next";
import localFont from "next/font/local";
import { Sora } from "next/font/google";
// import AnnouncementBar from "@/components/announcement-bar";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import WhatsAppFloatingButton from "@/components/whatsapp-floating-button";
import { siteContent } from "@/content/site-content";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

const arponaSans = localFont({
  src: [
    { path: "../src/fonts/Fontspring-DEMO-arponasans-thin.otf", weight: "100", style: "normal" },
    { path: "../src/fonts/Fontspring-DEMO-arponasans-extralight.otf", weight: "200", style: "normal" },
    { path: "../src/fonts/Fontspring-DEMO-arponasans-light.otf", weight: "300", style: "normal" },
    { path: "../src/fonts/Fontspring-DEMO-arponasans-regular.otf", weight: "400", style: "normal" },
    { path: "../src/fonts/Fontspring-DEMO-arponasans-medium.otf", weight: "500", style: "normal" },
    { path: "../src/fonts/Fontspring-DEMO-arponasans-semibold.otf", weight: "600", style: "normal" },
    { path: "../src/fonts/Fontspring-DEMO-arponasans-bold.otf", weight: "700", style: "normal" },
    { path: "../src/fonts/Fontspring-DEMO-arponasans-extrabold.otf", weight: "800", style: "normal" },
  ],
  variable: "--font-arpona-sans",
});

export const metadata: Metadata = {
  title: siteContent.layout.metadata.title,
  description: siteContent.layout.metadata.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-pattern-preview="identidade-visual"
      data-pattern-parallax="true"
      className={`${sora.variable} ${arponaSans.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden">
        <div className="site-shell flex min-h-screen flex-col">
          <div aria-hidden="true" className="site-pattern-layer site-pattern-layer-primary" />
          <div aria-hidden="true" className="site-pattern-layer site-pattern-layer-secondary" />
          <div className="site-shell-content flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <WhatsAppFloatingButton />
          </div>
        </div>
      </body>
    </html>
  );
}
