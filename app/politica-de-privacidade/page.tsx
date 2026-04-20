import type { Metadata } from "next";
import PrivacyPolicyPageContent from "@/components/privacy-policy-page-content";
import { siteContent } from "@/content/site-content";

const privacyPolicyMetadata = siteContent.pages.privacyPolicy.metadata;

export const metadata: Metadata = {
  title: privacyPolicyMetadata.title,
  description: privacyPolicyMetadata.description,
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyPageContent />;
}
