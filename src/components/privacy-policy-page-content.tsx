import { siteContent } from "@/content/site-content";
import PolicyPageLayout from "./policy-page-layout";

export default function PrivacyPolicyPageContent() {
  const content = siteContent.pages.privacyPolicy;

  return <PolicyPageLayout content={content} />;
}
