"use client";

import dynamic from "next/dynamic";

const WhatsAppFloatingButton = dynamic(() => import("@/components/whatsapp-floating-button"), {
  ssr: false,
});

export default function WhatsAppFloatingButtonLazy() {
  return <WhatsAppFloatingButton />;
}
