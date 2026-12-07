import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Linkedin, Facebook, Youtube } from "lucide-react";
import { siteConfig } from "@/content/site";
import Container from "@/components/ui/Container";
import EmailObfuscator from "@/components/ui/EmailObfuscator";
import NewsletterSection from "@/components/layout/NewsletterSection";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080B10] text-[#9299A5]">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Col 1: Logo & Company Info */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="inline-block w-fit rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
              aria-label="Contentify Homepage"
            >
              <div className="relative h-10 w-36">
                <Image
                  src="/images/logo.png"
                  alt="Contentify Logo"
                  fill
                  sizes="144px"
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="font-heading font-semibold text-[#F5F5F5] text-sm">
              {siteConfig.legalName}
            </p>
            <address className="not-italic text-sm text-[#9299A5] leading-relaxed">
              {siteConfig.address.full}
            </address>
            <div className="text-sm">
              <span className="text-[#9299A5]">Email: </span>
              <EmailObfuscator
                user="info"
                domain="contentify.co.in"
                className="text-[#F5F5F5]"
              />
            </div>
          </div>

          {/* Col 2: Quick Navigation Links */}
          <nav aria-label="Footer Quick Links">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F5F5F5] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.footerNavigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block rounded-sm py-0.5 transition-colors hover:text-[#F5B82E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3: Newsletter */}
          <div className="lg:col-span-1">
            <NewsletterSection />
          </div>

          {/* Col 4: Social Media */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F5F5F5] mb-4">
              Follow Us On:
            </h3>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contentify LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#111720] text-[#9299A5] transition-colors hover:border-[#F5B82E]/60 hover:text-[#F5B82E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contentify Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#111720] text-[#9299A5] transition-colors hover:border-[#F5B82E]/60 hover:text-[#F5B82E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
              >
                <Facebook className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contentify YouTube"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#111720] text-[#9299A5] transition-colors hover:border-[#F5B82E]/60 hover:text-[#F5B82E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
              >
                <Youtube className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Privacy */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-8 text-xs text-[#9299A5] gap-4">
          <p>© 2024 Contentify Technology Pvt Ltd</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="rounded-sm py-1 transition-colors hover:text-[#F5B82E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
