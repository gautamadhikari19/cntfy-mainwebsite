import type { Metadata } from "next";
import CaseStudiesIntroSection from "@/components/sections/case-studies/CaseStudiesIntroSection";
import CaseStudiesGridSection from "@/components/sections/case-studies/CaseStudiesGridSection";
import { caseStudiesContent } from "@/content/caseStudies";

export const metadata: Metadata = {
  title: caseStudiesContent.seo.title,
  description: caseStudiesContent.seo.description,
  alternates: {
    canonical: "https://www.contentify.co.in/case-studies",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesIntroSection />
      <CaseStudiesGridSection />
    </>
  );
}
