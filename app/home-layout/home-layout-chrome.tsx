"use client";

import { usePathname } from "next/navigation";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";
import WhatsAppFloatingButton from "@/app/components/whatsapp-floating-button";
import HomeLayoutControl from "./home-layout-control";
import { HomeLayoutProvider } from "./context";

const isLayoutPreviewEnabled =
  process.env.NEXT_PUBLIC_ENABLE_PATTERN_PREVIEW === "true";

export default function HomeLayoutChrome({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  return (
    <HomeLayoutProvider>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="pattern-preview-main flex-1">{children}</main>
        <SiteFooter />
        {isLayoutPreviewEnabled && isHomePage ? <HomeLayoutControl /> : null}
        <WhatsAppFloatingButton />
      </div>
    </HomeLayoutProvider>
  );
}
