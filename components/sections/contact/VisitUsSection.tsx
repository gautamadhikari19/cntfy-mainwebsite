import React from "react";
import { MapPin, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import { contactContent } from "@/content/contact";

export default function VisitUsSection() {
  const { visitUs } = contactContent;

  return (
    <section className="bg-[#080B10] py-20 sm:py-28 relative border-t border-white/5">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3 block">
              Our Location
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-[#F5F5F5] mb-6">
              {visitUs.heading}
            </h2>
            <p className="text-base sm:text-lg text-[#9299A5] leading-relaxed mb-10">
              {visitUs.description}
            </p>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#111720] p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5B82E]/10 text-[#F5B82E]">
                  <MapPin className="h-5 w-5" />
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

              {/* Opening Hours */}
              <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#111720] p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5B82E]/10 text-[#F5B82E]">
                  <Clock className="h-5 w-5" />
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

          {/* Interactive / Embedded Map */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111720] shadow-2xl h-[420px] relative">
              <iframe
                title="Contentify Location Map - Sector 40, Gurugram"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14032.53587424908!2d77.0543666!3d28.4453303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d18641a9e9a4f%3A0xe5be292fb2b87ff0!2sSector%2040%2C%20Gurugram%2C%20Haryana%20122001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(85%) contrast(120%)" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
