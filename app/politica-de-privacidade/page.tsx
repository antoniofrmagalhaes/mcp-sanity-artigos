import type { Metadata } from "next";
import PrivacyPolicyPageContent from "@/components/privacy-policy-page-content";
import { siteContent } from "@/content/site-content";
import { buildPageMetadata } from "@/lib/seo";

const privacyPolicyMetadata = siteContent.pages.privacyPolicy.metadata;

export const metadata: Metadata = buildPageMetadata({
  path: "/politica-de-privacidade",
  title: privacyPolicyMetadata.title,
  description: privacyPolicyMetadata.description,
});

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyPageContent />;
}
