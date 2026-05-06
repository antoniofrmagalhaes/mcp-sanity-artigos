import type { Metadata } from "next";
import ConsultationBookingPageContent from "@/components/consultation-booking-page-content";
import { siteContent } from "@/content/site-content";
import { buildPageMetadata } from "@/lib/seo";

const consultationBookingMetadata = siteContent.pages.consultationBooking.metadata;

export const metadata: Metadata = buildPageMetadata({
  path: "/agendar-consulta",
  title: consultationBookingMetadata.title,
  description: consultationBookingMetadata.description,
});

export const dynamic = "force-dynamic";

export default function ConsultationBookingPage() {
  return (
    <div className="pattern-surface pt-[84px]">
      <ConsultationBookingPageContent />
    </div>
  );
}
