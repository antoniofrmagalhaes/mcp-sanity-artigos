"use client";

import { useEffect, useState } from "react";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";
import WhatsAppFloatingButton from "@/app/components/whatsapp-floating-button";
import { getPageKeyFromPathname } from "./config";
import HomeLayoutControl from "./home-layout-control";
import { HomeLayoutProvider } from "./context";

const isLayoutPreviewEnabled =
  process.env.NEXT_PUBLIC_ENABLE_PATTERN_PREVIEW === "true";

export default function HomeLayoutChrome({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [clientPathname, setClientPathname] = useState("/");

  useEffect(() => {
    let frameId = 0;

    const updatePathname = () => {
      setClientPathname(window.location.pathname || "/");
    };

    const schedulePathnameSync = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updatePathname);
    };

    schedulePathnameSync();

    const originalPushState = window.history.pushState.bind(window.history);
    const originalReplaceState = window.history.replaceState.bind(window.history);

    window.history.pushState = function pushState(...args) {
      originalPushState(...args);
      schedulePathnameSync();
    };

    window.history.replaceState = function replaceState(...args) {
      originalReplaceState(...args);
      schedulePathnameSync();
    };

    window.addEventListener("popstate", schedulePathnameSync);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
      window.removeEventListener("popstate", schedulePathnameSync);
    };
  }, []);

  const activePageKey = getPageKeyFromPathname(clientPathname);
  const isStandalonePreviewRoute = clientPathname === "/teste-config";

  return (
    <HomeLayoutProvider activePageKey={activePageKey}>
      {isStandalonePreviewRoute ? (
        <main className="pattern-preview-main">{children}</main>
      ) : (
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="pattern-preview-main flex-1">{children}</main>
          <SiteFooter />
          {isLayoutPreviewEnabled ? <HomeLayoutControl /> : null}
          <WhatsAppFloatingButton />
        </div>
      )}
    </HomeLayoutProvider>
  );
}
