"use client";

import { useEffect, useState } from "react";
import { IoLogoWhatsapp } from "react-icons/io5";
import { siteContent } from "../content/site-content";

function toWhatsAppHref(phone: string) {
  const sanitizedPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${sanitizedPhone}`;
}

export default function WhatsAppFloatingButton() {
  const [badgeCount, setBadgeCount] = useState(1);
  const phone = siteContent.layout.announcementBar.phone;

  useEffect(() => {
    const firstDelay = 5000 + Math.floor(Math.random() * 5001);
    let secondTimeout: number | undefined;

    const firstTimeout = window.setTimeout(() => {
      setBadgeCount(2);

      secondTimeout = window.setTimeout(() => {
        setBadgeCount(3);
      }, 10000);
    }, firstDelay);

    return () => {
      window.clearTimeout(firstTimeout);
      if (secondTimeout) {
        window.clearTimeout(secondTimeout);
      }
    };
  }, []);

  return (
    <a
      href={toWhatsAppHref(phone)}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed right-7 bottom-7 z-50 flex h-18 w-18 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_rgba(37,211,102,0.35)] transition-transform duration-200 hover:scale-105"
    >
      <span
        aria-hidden="true"
        className="absolute h-14 w-14 rounded-full bg-[#6ee7a0]/40 animate-[ping_1.85s_ease-out_infinite]"
      />
      <span className="absolute -right-1 top-0 z-20 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#ff3b30] px-1.5 text-[11px] font-semibold leading-none text-white shadow-[0_8px_18px_rgba(255,59,48,0.34)]">
        {badgeCount}
      </span>
      <IoLogoWhatsapp className="relative z-10 h-[2.1rem] w-[2.1rem] text-white" />
    </a>
  );
}
