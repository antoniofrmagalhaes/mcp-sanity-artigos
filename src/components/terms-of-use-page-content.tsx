import { siteContent } from "@/content/site-content";
import PolicyPageLayout from "./policy-page-layout";

export default function TermsOfUsePageContent() {
  const content = siteContent.pages.termsOfUse;

  return <PolicyPageLayout content={content} />;
}
