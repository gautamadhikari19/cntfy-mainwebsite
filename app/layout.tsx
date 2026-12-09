import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { siteConfig } from "@/content/site";
import "./globals.css";

const heading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080B10",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.contentify.co.in"),
  title: "Best Performance Marketing Agency In Delhi | Contentify Private Ltd",
  description:
    "Contentify - The best performance marketing agency in Delhi. Our team of experts provides data-driven solutions to drive digital success for top clients in India.",
  verification: {
    google: siteConfig.verification.google,
    other: {
      "facebook-domain-verification": siteConfig.verification.facebook,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Contentify",
    title: "Best Performance Marketing Agency In Delhi | Contentify Private Ltd",
    description:
      "Contentify - The best performance marketing agency in Delhi. Our team of experts provides data-driven solutions to drive digital success for top clients in India.",
    url: "https://www.contentify.co.in",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Performance Marketing Agency In Delhi | Contentify Private Ltd",
    description:
      "Contentify - The best performance marketing agency in Delhi. Our team of experts provides data-driven solutions to drive digital success for top clients in India.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.contentify.co.in/#organization",
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: "https://www.contentify.co.in",
        logo: "https://www.contentify.co.in/images/logo.png",
        sameAs: [
          siteConfig.socialLinks.linkedin,
          siteConfig.socialLinks.youtube,
        ],
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.contentify.co.in/#localbusiness",
        name: siteConfig.legalName,
        image: "https://www.contentify.co.in/images/logo.png",
        telephone: siteConfig.phone,
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.state,
          postalCode: siteConfig.address.pincode,
          addressCountry: "IN",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "20:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "09:00",
            closes: "19:00",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.contentify.co.in/#website",
        url: "https://www.contentify.co.in",
        name: siteConfig.name,
        publisher: {
          "@id": "https://www.contentify.co.in/#organization",
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#080B10] text-[#F5F5F5] font-body selection:bg-[#F5B82E]/30 selection:text-white">
        <SmoothScroll />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-md focus:bg-[#F5B82E] focus:px-4 focus:py-2 focus:text-black focus:font-semibold focus:shadow-lg"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="relative z-0">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
