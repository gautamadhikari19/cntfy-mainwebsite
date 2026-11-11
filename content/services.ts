export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface ServicesContent {
  seo: {
    title: string;
    description: string;
  };
  hero: {
    heading: string;
    subheading: string;
    image: string;
  };
  services: ServiceItem[];
}

export const servicesContent: ServicesContent = {
  seo: {
    title: "Services We Offer | Contentify",
    description:
      "Discover the best performance marketing services with Contentify - India's top performance marketing agency. Drive results and maximize ROI. Get started today!",
  },
  hero: {
    heading: "Accelerate Your Success with Data-Driven Performance Marketing",
    subheading: "Our Services",
    image: "/images/services-hero.jpg",
  },
  services: [
    {
      id: "programmatic-media-display",
      title: "Programmatic Media & Display",
      description:
        "We use advanced algorithms to deliver highly targeted and personalized advertising experiences to your audience. Our programmatic media and display services use real-time bidding and machine learning to identify the right audience, message, and timing for your message.",
      image: "/images/Coding.jpg",
    },
    {
      id: "search-engine-optimization",
      title: "Search Engine Optimization",
      description:
        "Our AI-powered SEO services drive organic traffic to your website by optimizing it with data-driven techniques, keyword identification, on-page optimization, real-time performance tracking, and AI-powered link building for higher rankings and visibility.",
      image: "/images/seo.jpeg",
    },
    {
      id: "content-creation-marketing",
      title: "Content Creation & Marketing (ROI driven)",
      description:
        "Our content writing and marketing services create persuasive, trustworthy content that builds credibility with your audience. Using data-driven strategies, we drive targeted traffic, engagement, and conversions. With our ROI-focused approach, we ensure a robust content marketing return on investment.",
      image: "/images/Content-Marketing-Make-Sure-You-Avert-These-Mistakes.jpeg",
    },
    {
      id: "amazon-eretail-advertising",
      title: "Amazon & eRetail Advertising Strategy Services",
      description:
        "At Contentify, we specialize in maximizing e-commerce success on platforms like Amazon. Our experts will develop a comprehensive advertising strategy, driving more traffic, increasing visibility, and boosting sales. Services include PPC advertising, account management, and ongoing optimization for optimal results. We're here to help your business thrive.",
      image: "/images/st.jpg",
    },
    {
      id: "b2b-marketing",
      title: "Business-to-Business Marketing - Scaling Appointments",
      description:
        "Our expertise in B2B marketing helps scale your business through targeted strategies, market analysis, and connecting with valuable prospects. Using email, social media, and digital ads, our team generates qualified leads for your goals, be it product launches, market expansion, or business growth.",
      image: "/images/B2B-marketers-1.png",
    },
    {
      id: "influencer-marketing",
      title: "Influencer Marketing",
      description:
        "Influencer marketing leverages social media influencers with large followings to promote products or services. Our data-driven approach identifies optimal influencers, creates engaging strategies, and measures results for maximum ROI. Our expertise includes deal negotiations, creative campaigns, and result tracking.",
      image: "/images/influencer-g29893d02c_1920.jpg",
    },
    {
      id: "social-media-marketing",
      title: "Social Media Marketing & Advertising",
      description:
        "Social Media Marketing and Advertising utilize platforms like Facebook, Instagram, Twitter, LinkedIn, etc., to promote businesses to specific audiences. Contentify offers comprehensive services, including strategy creation, profile management, engaging content creation, ad campaigns, and performance analysis for optimal ROI. Our expert team boosts online presence, brand awareness, engagement, and customer conversions.",
      image: "/images/1643276001918.jpg",
    },
    {
      id: "email-marketing-strategy",
      title: "Email Marketing Strategy & Deployment",
      // TODO(content): This is the original text, which duplicates the social media description. Keep it verbatim.
      description:
        "Social Media Marketing and Advertising exploit platforms like Facebook, Instagram, Twitter, LinkedIn, etc., to market businesses to target audiences. Contentify offers all-encompassing services: strategy creation, profile management, engaging content creation, ad campaigns, and performance analysis for optimal ROI. Our social media experts bolster online presence, raise brand awareness, foster engagement, and convert followers into customers.",
      image: "/images/email_marketing_campaign_the_ultimate_guide.png",
    },
  ],
};
