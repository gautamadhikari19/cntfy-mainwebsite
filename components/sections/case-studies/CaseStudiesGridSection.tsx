import React from "react";
import { Layers } from "lucide-react";
import Container from "@/components/ui/Container";
import { caseStudiesContent } from "@/content/caseStudies";

export default function CaseStudiesGridSection() {
  const { caseStudies } = caseStudiesContent;

  if (!caseStudies || caseStudies.length === 0) {
    return (
      <section aria-label="Case Studies Status" className="bg-[#0D1118] py-16 sm:py-24">
        <Container>
          <div className="rounded-xl border border-white/10 bg-[#111720]/70 p-10 sm:p-12 text-center max-w-2xl mx-auto">
            <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-[#F5B82E]/25 bg-[#F5B82E]/10 text-[#F5B82E]">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-lg font-semibold text-[#F5F5F5] mb-2">
              Featured Client Results
            </h2>
            <p className="text-sm text-[#9299A5] leading-relaxed">
              Detailed case studies and programmatic campaign breakdowns are currently being updated.
            </p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section aria-label="Case Studies Grid" className="bg-[#0D1118] py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              className="rounded-xl border border-white/10 bg-[#111720] p-6"
            >
              <h2 className="text-xl font-heading font-bold text-[#F5F5F5]">
                {study.title}
              </h2>
              <p className="text-sm text-[#9299A5] mt-2">{study.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
