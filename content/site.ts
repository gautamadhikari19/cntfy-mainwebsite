export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  legalName: string;
  tagline: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    full: string;
  };
  openingHours: {
    monFri: string;
    sat: string;
    sun: string;
  };
  socialLinks: {
    linkedin: string;
    facebook: string;
    youtube: string;
  };
  navigation: NavItem[];
  footerNavigation: NavItem[];
  verification: {
    google: string;
    facebook: string;
  };
}

export const siteConfig: SiteConfig = {
  // TODO(content): Home page title says "Contentify Private Ltd" while footer says "Contentify Technology Pvt Ltd"
  name: "Contentify",
  legalName: "Contentify Technology Pvt Ltd",
  tagline: "The New Standard in Performance Marketing",
  phone: "+917892499027",
  phoneDisplay: "+91-7892499027",
  email: "info@contentify.co.in",
  address: {
    street: "1030 Sector 40",
    city: "Gurgaon", // also written as Gurugram
    state: "Haryana",
    pincode: "122001",
    full: "1030 Sector 40, Gurgaon Haryana 122001",
  },
  openingHours: {
    monFri: "Mon - Fri 9:00 am – 8:00 pm",
    sat: "Saturday 9:00 am – 7:00 pm",
    sun: "Sunday Closed",
  },
  socialLinks: {
    linkedin: "https://www.linkedin.com/company/contentify/",
    // TODO(content): Facebook link points to https://www.facebook.com/wix which is the Wix company page, not Contentify
    facebook: "https://www.facebook.com/wix",
    youtube: "https://youtu.be/HWkpLRUHSY8",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Why Us", href: "/vision" },
    { label: "Services", href: "/services" },
    // TODO(content): Nav item "Work / Insights" and hero "Discover Our Work" CTA both point to /case-studies, which currently has no case studies
    { label: "Work / Insights", href: "/case-studies" },
  ],
  footerNavigation: [
    { label: "Home", href: "/" },
    { label: "Why Us", href: "/vision" },
    { label: "Services", href: "/services" },
    { label: "Work / Insights", href: "/case-studies" },
    { label: "Get in Touch", href: "/contact-us" },
  ],
  verification: {
    google: "c5C7i81_cv2ZDFDgRy4gB9PwY4tpgwMfFSn8qz57NvM",
    facebook: "xwi42fp7h0ofk28bwq9o81n4h54yas",
  },
};
