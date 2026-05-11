"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { readCookieConsent, subscribeCookieConsent } from "@/lib/cookie-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

const sanitizeEnv = (value: string | undefined): string | null => {
  if (!value) return null;
  const normalized = value.trim();
  return normalized.length > 0 ? normalized : null;
};

const isPlaceholderTrackingId = (value: string) =>
  value.includes("XXXX") || value.includes("YOUR_");

const isValidTrackingId = (value: string | null, prefix?: string) => {
  if (!value || isPlaceholderTrackingId(value)) {
    return false;
  }

  return prefix ? value.startsWith(prefix) : true;
};

const getGoogleConsent = (isGranted: boolean) => {
  const value = isGranted ? "granted" : "denied";

  return {
    ad_personalization: value,
    ad_storage: value,
    ad_user_data: value,
    analytics_storage: value,
  };
};

const initializeGoogleConsent = (isGranted: boolean) => {
  if (typeof window === "undefined") {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  window.gtag("consent", "update", getGoogleConsent(isGranted));
};

export default function TrackingLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isTrackingActivated, setIsTrackingActivated] = useState(false);
  const [isMetaPixelReady, setIsMetaPixelReady] = useState(false);
  const lastMetaPageViewRef = useRef<string | null>(null);
  const consent = useSyncExternalStore(subscribeCookieConsent, readCookieConsent, () => null);

  const gtmId = sanitizeEnv(process.env.NEXT_PUBLIC_GTM_ID);
  const metaPixelId = sanitizeEnv(process.env.NEXT_PUBLIC_META_PIXEL_ID);
  const googleAdsId = sanitizeEnv(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID);

  const hasGtm = isValidTrackingId(gtmId, "GTM-");
  const hasMetaPixel = isValidTrackingId(metaPixelId);
  const hasGoogleAds = isValidTrackingId(googleAdsId, "AW-");

  const hasTrackingEnabled = useMemo(
    () => hasGtm || hasMetaPixel || hasGoogleAds,
    [hasGtm, hasMetaPixel, hasGoogleAds],
  );
  const hasConsentForTracking = consent === "accepted";

  useEffect(() => {
    if (!hasTrackingEnabled) {
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let idleId: number | null = null;
    let isActivated = false;

    const activateTracking = () => {
      if (isActivated) {
        return;
      }

      isActivated = true;
      setIsTrackingActivated(true);
      window.removeEventListener("pointerdown", activateTracking);
      window.removeEventListener("keydown", activateTracking);
      window.removeEventListener("scroll", activateTracking);
      window.removeEventListener("touchstart", activateTracking);
    };

    const hasIdleCallbackApi =
      typeof window.requestIdleCallback === "function" &&
      typeof window.cancelIdleCallback === "function";

    window.addEventListener("pointerdown", activateTracking, { passive: true });
    window.addEventListener("keydown", activateTracking);
    window.addEventListener("scroll", activateTracking, { passive: true });
    window.addEventListener("touchstart", activateTracking, { passive: true });

    if (hasIdleCallbackApi) {
      idleId = window.requestIdleCallback(activateTracking, { timeout: 4000 });
    } else {
      timeoutId = setTimeout(activateTracking, 2500);
    }

    return () => {
      if (idleId !== null) {
        window.cancelIdleCallback(idleId);
      }

      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }

      window.removeEventListener("pointerdown", activateTracking);
      window.removeEventListener("keydown", activateTracking);
      window.removeEventListener("scroll", activateTracking);
      window.removeEventListener("touchstart", activateTracking);
    };
  }, [hasTrackingEnabled]);

  useEffect(() => {
    if (!isTrackingActivated || (!hasGtm && !hasGoogleAds)) {
      return;
    }

    initializeGoogleConsent(hasConsentForTracking);
  }, [hasConsentForTracking, hasGoogleAds, hasGtm, isTrackingActivated]);

  useEffect(() => {
    if (!hasMetaPixel || !isTrackingActivated || !window.fbq) {
      return;
    }

    window.fbq("consent", hasConsentForTracking ? "grant" : "revoke");
  }, [hasConsentForTracking, hasMetaPixel, isTrackingActivated]);

  useEffect(() => {
    if (
      !hasMetaPixel ||
      !hasConsentForTracking ||
      !isTrackingActivated ||
      !isMetaPixelReady ||
      !window.fbq
    ) {
      return;
    }

    const pageViewKey = `${pathname}?${searchParams.toString()}`;

    if (lastMetaPageViewRef.current === pageViewKey) {
      return;
    }

    lastMetaPageViewRef.current = pageViewKey;
    window.fbq("track", "PageView");
  }, [
    hasMetaPixel,
    hasConsentForTracking,
    pathname,
    searchParams,
    isTrackingActivated,
    isMetaPixelReady,
  ]);

  if (!hasTrackingEnabled || !hasConsentForTracking || !isTrackingActivated) return null;

  return (
    <>
      {hasGtm ? (
        <>
          <Script
            id="gtm-loader"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];
                w.gtag=w.gtag||function(){w[l].push(arguments);}
                w.gtag('consent','default',${JSON.stringify(getGoogleConsent(true))});
                w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
                var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
                j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${gtmId}');
              `,
            }}
          />
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      ) : hasGoogleAds ? (
        <>
          <Script
            id="google-ads-lib"
            src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`}
            strategy="afterInteractive"
          />
          <Script
            id="google-ads-config"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('consent', 'default', ${JSON.stringify(getGoogleConsent(true))});
                gtag('js', new Date());
                gtag('config', '${googleAdsId}');
              `,
            }}
          />
        </>
      ) : null}

      {hasMetaPixel ? (
        <Script
          id="meta-pixel-loader"
          strategy="afterInteractive"
          onReady={() => setIsMetaPixelReady(true)}
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
              n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
              (window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
              fbq('consent', 'grant');
              fbq('init', '${metaPixelId}');
            `,
          }}
        />
      ) : null}
    </>
  );
}
