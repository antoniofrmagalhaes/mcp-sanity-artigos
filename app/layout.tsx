import type { Metadata } from "next";
import localFont from "next/font/local";
import { Roboto, Sora } from "next/font/google";
// import AnnouncementBar from "./components/announcement-bar";
import HomeLayoutChrome from "./home-layout/home-layout-chrome";
import { siteContent } from "./content/site-content";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${roboto.variable} ${sora.variable} ${arponaSans.variable} ${royalCastle.variable}`}
    >
      <body className="min-h-screen">
        <HomeLayoutChrome>{children}</HomeLayoutChrome>
      </body>
    </html>
  );
}
