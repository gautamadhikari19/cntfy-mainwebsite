import React from "react";
import Container from "@/components/ui/Container";
import { caseStudiesContent } from "@/content/caseStudies";

export default function CaseStudiesGridSection() {
  const { caseStudies } = caseStudiesContent;

  // TODO(content): The live page has no actual case studies. Prepared for future entries without inventing claims.
  if (!caseStudies || caseStudies.length === 0) {
    return (
      <section className="bg-[#0D1118] py-16 sm:py-24">
        <Container>
          <div className="rounded-2xl border border-white/5 bg-[#111720]/50 p-12 text-center max-w-2xl mx-auto">
            <div className="h-2 w-12 rounded bg-[#F5B82E]/40 mx-auto mb-4" />
            <h3 className="font-heading text-lg font-semibold text-[#F5F5F5] mb-2">
              Featured Client Results
            </h3>
            <p className="text-sm text-[#9299A5]">
              Detailed case studies and programmatic campaign breakdowns are currently being updated.
            </p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-[#0D1118] py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              className="rounded-2xl border border-white/10 bg-[#111720] p-6"
            >
              <h3 className="text-xl font-heading font-bold text-[#F5F5F5]">
                {study.title}
              </h3>
              <p className="text-sm text-[#9299A5] mt-2">{study.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
