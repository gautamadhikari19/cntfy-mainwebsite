import React from "react";
import { MapPin, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import { contactContent } from "@/content/contact";

export default function VisitUsSection() {
  const { visitUs } = contactContent;

  return (
    <section
      aria-labelledby="visit-us-heading"
      className="bg-[#080B10] py-20 sm:py-28 relative border-t border-white/5"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3 block">
              Our Location
            </span>
            <h2
              id="visit-us-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-[#F5F5F5] mb-6"
            >
              {visitUs.heading}
            </h2>
            <p className="text-base sm:text-lg text-[#9299A5] leading-relaxed mb-10">
              {visitUs.description}
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#111720] p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5B82E]/10 text-[#F5B82E]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-semibold text-[#F5F5F5] mb-1">
                    {visitUs.addressHeading}
                  </h3>
                  <p className="text-sm text-[#9299A5] leading-relaxed">
                    {visitUs.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#111720] p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5B82E]/10 text-[#F5B82E]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-semibold text-[#F5F5F5] mb-1">
                    {visitUs.openingHoursHeading}
                  </h3>
                  <p className="text-sm text-[#9299A5] leading-relaxed">
                    {visitUs.openingHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111720] flex flex-col">
              <div className="h-[380px] w-full relative">
                <iframe
                  title="Contentify Location Map - Sector 40, Gurugram"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=77.0445%2C28.4385%2C77.0645%2C28.4525&layer=mapnik&marker=28.44533%2C77.05437"
                  width="100%"
                  height="100%"
                  className="block h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex items-center justify-between border-t border-white/10 bg-[#0D1118] px-4 py-3 text-xs text-[#9299A5]">
                <span>Sector 40, Gurugram</span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(visitUs.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#F5B82E] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] rounded-sm"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
