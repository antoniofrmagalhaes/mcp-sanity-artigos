import { MessageCircle } from "lucide-react";
import { siteContent } from "../content/site-content";

function toWhatsAppHref(phone: string) {
  const sanitizedPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${sanitizedPhone}`;
}

export default function WhatsAppFloatingButton() {
  const phone = siteContent.layout.announcementBar.phone;

  return (
    <a
      href={toWhatsAppHref(phone)}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex h-15 w-15 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_rgba(37,211,102,0.35)] transition-transform duration-200 hover:scale-105"
    >
      <MessageCircle className="h-7 w-7" strokeWidth={2.4} />
    </a>
  );
}
