import type { Metadata } from "next";
import ContactIntroSection from "@/components/sections/contact/ContactIntroSection";
import ContactFormSection from "@/components/sections/contact/ContactFormSection";
import VisitUsSection from "@/components/sections/contact/VisitUsSection";
import { contactContent } from "@/content/contact";

export const metadata: Metadata = {
  title: contactContent.seo.title,
  description: contactContent.seo.description,
  alternates: {
    canonical: "https://www.contentify.co.in/contact-us",
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactIntroSection />
      <ContactFormSection />
      <VisitUsSection />
    </>
  );
}
