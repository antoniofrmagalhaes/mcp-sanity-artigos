import type { Metadata } from "next";
import { Sora } from "next/font/google";
// import AnnouncementBar from "./components/announcement-bar";
import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";
import WhatsAppFloatingButton from "./components/whatsapp-floating-button";
import { siteContent } from "./content/site-content";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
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
    <html lang="pt-BR" className={sora.variable}>
      <body className="min-h-screen">
        <div className="flex min-h-screen flex-col">
          {/* <AnnouncementBar /> */}
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <WhatsAppFloatingButton />
        </div>
      </body>
    </html>
  );
}
