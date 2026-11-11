import type { Metadata } from "next";
import PrivacyPolicySection from "@/components/sections/privacy/PrivacyPolicySection";
import { privacyPolicyContent } from "@/content/privacy";

export const metadata: Metadata = {
  title: privacyPolicyContent.seo.title,
  description: privacyPolicyContent.seo.description,
  alternates: {
    canonical: "https://www.contentify.co.in/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PrivacyPolicySection />
    </>
  );
}
