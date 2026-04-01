import type { Metadata } from "next";
import ConsultationBookingPageContent from "../components/consultation-booking-page-content";

export const metadata: Metadata = {
  title: "Agendar Consulta | Nathália Valadares",
  description:
    "Solicite seu agendamento de consulta com data e horário preferenciais e continue pelo WhatsApp.",
};

export const dynamic = "force-dynamic";

export default function ConsultationBookingPage() {
  return <ConsultationBookingPageContent />;
}
