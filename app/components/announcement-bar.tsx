import { Mail, Phone } from "lucide-react";
import { siteContent } from "../content/site-content";

export default function AnnouncementBar() {
  const content = siteContent.layout.announcementBar;

  return (
    <div className="border-b border-[rgba(255,255,255,0.08)] bg-[#062c33] text-[var(--color-transparency)]">
      <div className="mx-auto flex min-h-8 w-full max-w-[1280px] items-center justify-center gap-12 px-6 text-[12px] lg:px-10">
        <a
          href={`tel:${content.phone.replace(/\s/g, "")}`}
          className="inline-flex items-center gap-2 transition-opacity duration-200 hover:opacity-80"
        >
          <Phone className="h-3.5 w-3.5 text-[var(--color-elegance)]" strokeWidth={1.8} />
          <span>{content.phone}</span>
        </a>

        <a
          href={`mailto:${content.email}`}
          className="inline-flex items-center gap-2 transition-opacity duration-200 hover:opacity-80"
        >
          <Mail className="h-3.5 w-3.5 text-[var(--color-elegance)]" strokeWidth={1.8} />
          <span>{content.email}</span>
        </a>
      </div>
    </div>
  );
}
