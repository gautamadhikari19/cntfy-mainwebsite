export interface HomeContent {
  seo: {
    // TODO(content): Home page title says "Contentify Private Ltd" while the footer says "Contentify Technology Pvt Ltd"
    title: string;
    description: string;
    canonical: string;
  };
  hero: {
    eyebrow: string;
    headlinePart1: string;
    headlinePart2: string;
    supportingText: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
  };
  clientLogos: {
    heading: string;
    logos: Array<{
      id: number;
      src: string;
      // TODO(content): Partner logos have no names/alt text in the original site
      alt: string;
    }>;
  };
  about: {
    headlinePart1: string;
    headlinePart2: string;
    description: string;
    secondaryParagraph: string;
    cta: {
      label: string;
      href: string;
    };
  };
  servicesOverview: {
    headingPart1: string;
    headingPart2: string;
    supportingText: string;
    cta: {
      label: string;
      href: string;
    };
    // TODO(content): Cards 3 and 4 ("Web Development & Landing Pages", "Analytics & Reporting") do not appear on current /services page
    cards: Array<{
      id: string;
      title: string;
      description: string;
      icon: string;
    }>;
  };
  insights: {
    headlinePart1: string;
    headlinePart2: string;
    description: string;
    featureBlocks: Array<{
      title: string;
      paragraphs: string[];
    }>;
  };
  stats: {
    heading: string;
    items: Array<{
      value: number;
      suffix: string;
      label: string;
    }>;
  };
  finalCta: {
    headlinePart1: string;
    headlinePart2: string;
    supportingText: string;
    cta: {
      label: string;
      href: string;
    };
  };
}

export const homeContent: HomeContent = {
  seo: {
    title: "Best Performance Marketing Agency In Delhi | Contentify Private Ltd",
    description:
      "Contentify - The best performance marketing agency in Delhi. Our team of experts provides data-driven solutions to drive digital success for top clients in India.",
    canonical: "https://www.contentify.co.in",
  },
  hero: {
    eyebrow: "Use data to get a 360-Degree view of your business",
    headlinePart1: "The New Standard",
    headlinePart2: "in Performance Marketing",
    supportingText:
      "We use data, creativity and technology to help brands grow faster, make smarter decisions and achieve measurable results.",
    primaryCta: {
      label: "Get in Touch",
      href: "/contact-us",
    },
    secondaryCta: {
      // TODO(content): Points to /case-studies, which currently has no case studies
      label: "Discover Our Work",
      href: "/case-studies",
    },
  },
  clientLogos: {
    heading: "Our Top Happy Partners",
    logos: Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      src: `/images/partners/partner-${String(i + 1).padStart(2, "0")}.png`,
      alt: `Partner logo ${i + 1}`,
    })),
  },
  about: {
    headlinePart1: "Turning Data Into",
    headlinePart2: "Real Business Growth",
    description:
      "At Contentify, we combine creativity, technology and data-driven insights to build marketing strategies that deliver measurable business outcomes.",
    secondaryParagraph:
      "We are a data-driven performance marketing company delivering scalable results to top clients in India. Our in-house team and data-driven approach, combined with access to a 4 million record database and over 10,000 influencers, allow us to provide comprehensive digital marketing solutions. Our goal is to help clients succeed in the digital world and achieve their marketing goals.",
    cta: {
      label: "Learn More",
      href: "/vision",
    },
  },
  servicesOverview: {
    headingPart1: "Performance Marketing",
    headingPart2: "Solutions for Every Stage",
    supportingText:
      "From strategy to execution, we deliver integrated digital solutions that help brands attract, engage and convert.",
    cta: {
      label: "View All Services",
      href: "/services",
    },
    cards: [
      {
        id: "performance-marketing",
        title: "Performance Marketing",
        description:
          "Paid advertising, campaign optimization and conversion growth.",
        icon: "TrendingUp",
      },
      {
        id: "social-media-content",
        title: "Social Media & Content",
        description:
          "Social strategy, creative content and brand engagement.",
        icon: "Share2",
      },
      {
        id: "web-development",
        title: "Web Development & Landing Pages",
        description:
          "High-performing websites and conversion-focused landing pages.",
        icon: "Code2",
      },
      {
        id: "analytics-reporting",
        title: "Analytics & Reporting",
        description:
          "Data tracking, performance insights and reporting.",
        icon: "BarChart3",
      },
    ],
  },
  insights: {
    headlinePart1: "Turning Insights",
    headlinePart2: "Into Opportunities",
    description:
      "We combine research, creative thinking and performance analytics to identify opportunities and build strategies that deliver meaningful growth.",
    featureBlocks: [
      {
        title: "Performance Marketing",
        paragraphs: [
          "We specialize in performance marketing, a data-driven approach to digital advertising that focuses on delivering measurable results for our clients.",
          "By leveraging data points and creating algorithms, we provide comprehensive solutions that drive performance for top companies in industries such as EdTech, Ecommerce, Retail, Finance, NGOs, and more.",
        ],
      },
      {
        title: "Ecommerce Scalability",
        paragraphs: [
          "We are helping ecommerce companies scale their businesses through data-driven digital marketing solutions. Our team leverages data points and algorithms to deliver scalable results for clients in the ecommerce space, including industry leaders such as Amazon and Flipkart.",
          "Whether you're looking to increase traffic, drive conversions, or build your brand, our team of experts is here to help you succeed in the competitive ecommerce landscape.",
        ],
      },
      {
        title: "Data Driven Search Engine Optimisation",
        paragraphs: [
          "We utilize the latest in artificial intelligence (AI) technology to deliver cutting-edge SEO solutions to our clients. Our AI-powered approach to SEO helps our clients stay ahead of the curve and reach their target audience more effectively.",
          "From keyword research and optimization to link building and content creation, our team of experts leverages AI to deliver results-driven SEO solutions that drive traffic, increase conversions, and build brand awareness. Whether you're a small business or a large corporation, our AI-powered SEO solutions can help you achieve your online marketing goals",
        ],
      },
      {
        title: "Content Marketing & Amplification",
        paragraphs: [
          "We specialize in delivering comprehensive content marketing and amplification solutions to help our clients build their brands and reach their target audience.",
          "Our team of experts creates high-quality, engaging content that resonates with your audience, while our amplification strategies ensure that your content is seen by the right people, at the right time.",
          "From blog posts and infographics to social media campaigns and email marketing, our content marketing and amplification solutions are designed to drive traffic, increase conversions, and build your brand.",
        ],
      },
    ],
  },
  stats: {
    heading: "We Take Pride in Our Numbers",
    items: [
      {
        value: 6,
        suffix: "+",
        label: "Years in Performance Marketing",
      },
      {
        value: 1500,
        suffix: "+",
        label: "Campaigns For Business Partners",
      },
      {
        value: 500,
        suffix: "M+",
        label: "Visibility for Leading Brands",
      },
      {
        value: 2,
        suffix: "M+",
        label: "Leads Generated For Banks, Edtech, etc",
      },
      {
        value: 30,
        suffix: "+",
        label: "Team Members",
      },
    ],
  },
  finalCta: {
    headlinePart1: "Ready to Accelerate",
    headlinePart2: "Your Business?",
    supportingText:
      "Let's create a performance-driven marketing strategy that takes your business to the next level.",
    cta: {
      label: "Get Started",
      href: "/get-started",
    },
  },
};
