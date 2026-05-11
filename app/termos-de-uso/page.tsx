import type { Metadata } from "next";
import TermsOfUsePageContent from "@/components/terms-of-use-page-content";
import { siteContent } from "@/content/site-content";
import { buildPageMetadata } from "@/lib/seo";

const termsOfUseMetadata = siteContent.pages.termsOfUse.metadata;

export const metadata: Metadata = buildPageMetadata({
  path: "/termos-de-uso",
  title: termsOfUseMetadata.title,
  description: termsOfUseMetadata.description,
});

export default function TermsOfUsePage() {
  return <TermsOfUsePageContent />;
}
