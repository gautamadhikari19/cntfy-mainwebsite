import type { Metadata } from "next";
import MissionSection from "@/components/sections/why-us/MissionSection";
import OurStorySection from "@/components/sections/why-us/OurStorySection";
import WhatWeBelieveSection from "@/components/sections/why-us/WhatWeBelieveSection";
import { whyUsContent } from "@/content/whyUs";

export const metadata: Metadata = {
  title: whyUsContent.seo.title,
  description: whyUsContent.seo.description,
  alternates: {
    canonical: "https://www.contentify.co.in/vision",
  },
};

export default function WhyUsPage() {
  return (
    <>
      <MissionSection />
      <OurStorySection />
      <WhatWeBelieveSection />
    </>
  );
}
