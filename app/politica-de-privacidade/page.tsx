import type { Metadata } from "next";
import PrivacyPolicyPageContent from "../components/privacy-policy-page-content";

export const metadata: Metadata = {
  title: "Política de Privacidade | Nathália Valadares",
  description:
    "Entenda como os dados pessoais são coletados, utilizados, compartilhados e protegidos neste site, com base na LGPD.",
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyPageContent />;
}
