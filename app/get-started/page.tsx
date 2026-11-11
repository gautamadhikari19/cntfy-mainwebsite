import type { Metadata } from "next";
import GetStartedSection from "@/components/sections/get-started/GetStartedSection";
import { getStartedContent } from "@/content/getStarted";

export const metadata: Metadata = {
  title: getStartedContent.seo.title,
  description: getStartedContent.seo.description,
  alternates: {
    canonical: "https://www.contentify.co.in/get-started",
  },
};

export default function GetStartedPage() {
  return (
    <>
      <GetStartedSection />
    </>
  );
}
