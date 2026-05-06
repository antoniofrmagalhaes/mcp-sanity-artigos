"use client";

import { useEffect, useRef, useState } from "react";
import { IoChevronUp, IoClose, IoLogoWhatsapp } from "react-icons/io5";
import { siteContent } from "@/content/site-content";

function toWhatsAppHref(phone: string) {
  const sanitizedPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${sanitizedPhone}`;
}

export default function WhatsAppFloatingButton() {
  const [badgeCount, setBadgeCount] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isWidgetReady, setIsWidgetReady] = useState(false);

  const phone = siteContent.layout.announcementBar.phone;

  const showTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollRafRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (showTimeoutRef.current) {
      clearTimeout(showTimeoutRef.current);
      showTimeoutRef.current = null;
    }

    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  };

  const dismissBubble = () => {
    setShowBubble(false);
    clearTimers();
  };

  useEffect(() => {
    const setupWidget = () => {
      setIsWidgetReady(true);

      showTimeoutRef.current = setTimeout(() => {
        setBadgeCount(1);
        setShowBubble(true);
      }, 5000);

      hideTimeoutRef.current = setTimeout(() => {
        setShowBubble(false);
      }, 25000);
    };

    const hasIdleCallbackApi =
      typeof window.requestIdleCallback === "function" &&
      typeof window.cancelIdleCallback === "function";

    if (hasIdleCallbackApi) {
      const idleId = window.requestIdleCallback(() => {
        setupWidget();
      });

      return () => {
        window.cancelIdleCallback(idleId);
        clearTimers();
      };
    }

    const fallbackId = setTimeout(setupWidget, 1200);

    return () => {
      clearTimeout(fallbackId);
      clearTimers();
    };
  }, []);

  useEffect(() => {
    if (!isWidgetReady) {
      return;
    }

    const onScroll = () => {
      if (scrollRafRef.current !== null) {
        return;
      }

      scrollRafRef.current = window.requestAnimationFrame(() => {
        setShowBackToTop(window.scrollY > 280);
        scrollRafRef.current = null;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = null;
      }
      window.removeEventListener("scroll", onScroll);
    };
  }, [isWidgetReady]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-end gap-2 sm:bottom-6 sm:right-6 sm:gap-3">
      <div
        className={[
          "relative transition-all duration-300",
          "w-[min(220px,calc(100vw-92px))] sm:w-[220px]",
          "max-[380px]:hidden",
          showBubble ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-2 opacity-0",
        ].join(" ")}
      >
        <div className="relative rounded-[8px] border border-[#f1f1f1] bg-white px-3 py-2.5 pr-9 text-left text-[13px] leading-[1.4] text-[#222] shadow-[0_8px_24px_rgba(0,0,0,0.08)] sm:px-4 sm:py-3 sm:pr-10 sm:text-[14px]">
          <button
            type="button"
            aria-label="Fechar mensagem"
            onClick={dismissBubble}
            className="cursor-pointer absolute right-2 top-2 inline-flex h-5 w-5 items-center justify-center rounded-full text-[#8e8e8e] transition-colors hover:bg-black/5 hover:text-[#555]"
          >
            <IoClose className="h-3.5 w-3.5" />
          </button>
          Oi, como podemos te ajudar?
        </div>

        <span className="absolute right-[-6px] top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-b border-r border-[#f1f1f1] bg-white" />
      </div>

      <div className="flex w-16 flex-col items-center gap-2 sm:w-[4.5rem] sm:gap-3">
        <button
          type="button"
          aria-label="Voltar ao topo"
          onClick={scrollToTop}
          className={[
            "cursor-pointer flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(201,169,110,0.42)]",
            "bg-[var(--color-noir)] text-[var(--color-gold-highlight)] shadow-[var(--button-shadow-sm)]",
            "transition-all duration-200 hover:-translate-y-px hover:border-[rgba(232,212,168,0.64)] hover:bg-[var(--color-dark-brown)] hover:text-[var(--color-parchment)]",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-muted-gold)] active:shadow-none",
            "sm:h-[3.25rem] sm:w-[3.25rem]",
            showBackToTop
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none translate-y-2 opacity-0",
          ].join(" ")}
        >
          <IoChevronUp className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>

        <a
          href={toWhatsAppHref(phone)}
          target="_blank"
          rel="noreferrer"
          aria-label="Falar no WhatsApp"
          onClick={dismissBubble}
          className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_rgba(37,211,102,0.35)] transition-transform duration-200 hover:scale-105 sm:h-[4.5rem] sm:w-[4.5rem]"
        >
          <span
            aria-hidden="true"
            className="absolute h-12 w-12 rounded-full bg-[#6ee7a0]/40 animate-[ping_1.85s_ease-out_infinite] sm:h-14 sm:w-14"
          />

          {badgeCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -right-1 top-0 z-20 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ff3b30] px-1.5 text-[10px] font-semibold leading-none text-white shadow-[0_8px_18px_rgba(255,59,48,0.34)] sm:h-6 sm:min-w-6 sm:text-[11px]"
            >
              {badgeCount}
            </span>
          )}

          <IoLogoWhatsapp className="relative z-10 h-[1.85rem] w-[1.85rem] text-white sm:h-[2.1rem] sm:w-[2.1rem]" />
        </a>
      </div>
    </div>
  );
}
