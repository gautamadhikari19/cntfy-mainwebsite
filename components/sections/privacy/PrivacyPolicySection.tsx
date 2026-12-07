import React from "react";
import Container from "@/components/ui/Container";
import { privacyPolicyContent } from "@/content/privacy";

export default function PrivacyPolicySection() {
  const { title, lastUpdated, sections, closingNote } = privacyPolicyContent;

  return (
    <section aria-labelledby="privacy-heading" className="bg-[#080B10] py-20 sm:py-28 relative">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Table of Contents - Desktop Sticky Sidebar (no skipped h3 before h1) */}
          <aside
            aria-label="Table of Contents"
            className="hidden lg:block lg:col-span-4"
          >
            <div className="sticky top-28 rounded-xl border border-white/10 bg-[#0D1118] p-6">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#F5B82E] mb-4">
                Table of Contents
              </p>
              <nav aria-label="Privacy policy sections" className="space-y-1.5 text-xs">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block rounded-sm text-[#9299A5] hover:text-[#F5B82E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] transition-colors py-1 truncate"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Legal Document Body */}
          <article className="lg:col-span-8">
            <div className="rounded-xl border border-white/10 bg-[#0D1118] p-8 sm:p-12">
              <h1
                id="privacy-heading"
                className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F5F5F5] mb-2"
              >
                {title}
              </h1>
              <p className="text-xs font-mono text-[#F5B82E] mb-10">
                {lastUpdated}
              </p>

              <div className="space-y-10 text-sm sm:text-base text-[#9299A5] leading-relaxed">
                {sections.map((section) => (
                  <div key={section.id} id={section.id} className="scroll-mt-28">
                    <h2 className="text-lg sm:text-xl font-heading font-bold text-[#F5F5F5] mb-3 border-b border-white/10 pb-2">
                      {section.title}
                    </h2>
                    <div className="space-y-2.5">
                      {section.content.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>

                    {section.subsections && (
                      <div className="mt-4 space-y-4 pl-4 border-l border-white/10">
                        {section.subsections.map((sub, subIdx) => (
                          <div key={subIdx}>
                            <h3 className="font-heading font-semibold text-[#F5F5F5] text-sm mb-2">
                              {sub.title}
                            </h3>
                            <ul className="space-y-2 list-disc list-inside">
                              {sub.items.map((item, itemIdx) => (
                                <li key={itemIdx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                <div className="border-t border-white/10 pt-6 mt-10">
                  <p className="italic text-sm text-[#F5F5F5]">
                    {closingNote}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
