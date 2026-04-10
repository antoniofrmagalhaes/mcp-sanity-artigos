import { IoLogoWhatsapp } from "react-icons/io5";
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
      className="fixed right-7 bottom-7 z-50 flex h-18 w-18 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_rgba(37,211,102,0.35)] transition-transform duration-200 hover:scale-105"
    >
      <span
        aria-hidden="true"
        className="absolute h-14 w-14 rounded-full bg-[#6ee7a0]/40 animate-[ping_1.85s_ease-out_infinite]"
      />
      <IoLogoWhatsapp className="relative z-10 h-[2.1rem] w-[2.1rem] text-white" />
    </a>
  );
}
