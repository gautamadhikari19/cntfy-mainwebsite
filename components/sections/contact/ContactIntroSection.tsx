import React from "react";
import Image from "next/image";
import { Phone, Mail, Share2, Linkedin, Facebook, Youtube } from "lucide-react";
import Container from "@/components/ui/Container";
import EmailObfuscator from "@/components/ui/EmailObfuscator";
import ParticleNetwork from "@/components/visuals/ParticleNetwork";
import MotionReveal from "@/components/ui/MotionReveal";
import { contactContent } from "@/content/contact";
import { siteConfig } from "@/content/site";

export default function ContactIntroSection() {
  const { intro } = contactContent;

  return (
    <section
      aria-labelledby="contact-intro-heading"
      className="relative overflow-hidden bg-[#080B10] py-20 sm:py-28 border-b border-white/5"
    >
      <ParticleNetwork nodeCountDesktop={35} nodeCountMobile={15} className="opacity-30" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <MotionReveal direction="up" className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3 block">
              Get in Touch
            </span>
            <h1
              id="contact-intro-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-[#F5F5F5] leading-[1.12]"
            >
              {intro.heading}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#9299A5] leading-relaxed max-w-2xl">
              {intro.description}
            </p>

            {/* Quick Contact Cards */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Phone */}
              <div className="rounded-xl border border-white/10 bg-[#111720] p-4 transition-colors hover:border-white/20">
                <div className="flex items-center gap-2 text-[#F5B82E] mb-1.5">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h2 className="font-heading text-sm font-semibold text-[#F5F5F5]">
                    {intro.phoneLabel}
                  </h2>
                </div>
                <a
                  href={intro.phoneHref}
                  className="inline-block py-1 text-xs text-[#9299A5] hover:text-[#F5B82E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] rounded-sm transition-colors"
                >
                  {intro.phoneNumber}
                </a>
              </div>

              {/* Email */}
              <div className="rounded-xl border border-white/10 bg-[#111720] p-4 transition-colors hover:border-white/20">
                <div className="flex items-center gap-2 text-[#F5B82E] mb-1.5">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h2 className="font-heading text-sm font-semibold text-[#F5F5F5]">
                    {intro.emailLabel}
                  </h2>
                </div>
                <div className="py-1">
                  <EmailObfuscator
                    user="info"
                    domain="contentify.co.in"
                    className="text-xs text-[#9299A5]"
                  />
                </div>
              </div>

              {/* Social Media */}
              <div className="rounded-xl border border-white/10 bg-[#111720] p-4 transition-colors hover:border-white/20">
                <div className="flex items-center gap-2 text-[#F5B82E] mb-1.5">
                  <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h2 className="font-heading text-sm font-semibold text-[#F5F5F5]">
                    {intro.socialMediaLabel}
                  </h2>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <a
                    href={siteConfig.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contentify LinkedIn"
                    className="flex h-8 w-8 items-center justify-center rounded-md text-[#9299A5] hover:text-[#F5B82E] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] transition-colors"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={siteConfig.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contentify Facebook"
                    className="flex h-8 w-8 items-center justify-center rounded-md text-[#9299A5] hover:text-[#F5B82E] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] transition-colors"
                  >
                    <Facebook className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={siteConfig.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contentify YouTube"
                    className="flex h-8 w-8 items-center justify-center rounded-md text-[#9299A5] hover:text-[#F5B82E] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] transition-colors"
                  >
                    <Youtube className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal direction="left" delay={0.12} className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0D1118]">
              <Image
                src={intro.image}
                alt="Contact Contentify"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover filter brightness-[0.8] contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080B10]/80 via-transparent to-transparent" />
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
