import type { Metadata } from "next";
import CookiePolicyPageContent from "@/components/cookie-policy-page-content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/politica-de-cookies",
  title: "Política de Cookies | Nathália Valadares",
  description:
    "Entenda quais cookies utilizamos neste site, para quais finalidades e como gerenciar suas preferências de consentimento.",
});

export default function CookiePolicyPage() {
  return <CookiePolicyPageContent />;
}
