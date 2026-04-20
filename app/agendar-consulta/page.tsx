import type { Metadata } from "next";
import ConsultationBookingPageContent from "@/components/consultation-booking-page-content";
import { siteContent } from "@/content/site-content";

const consultationBookingMetadata = siteContent.pages.consultationBooking.metadata;

export const metadata: Metadata = {
  title: consultationBookingMetadata.title,
  description: consultationBookingMetadata.description,
};

export const dynamic = "force-dynamic";

export default function ConsultationBookingPage() {
  return <ConsultationBookingPageContent />;
}
