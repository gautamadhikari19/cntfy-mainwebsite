export interface CaseStudyItem {
  id: string;
  title: string;
  client: string;
  description: string;
  stats?: string;
  image?: string;
}

export interface CaseStudiesContent {
  seo: {
    title: string;
    description: string;
  };
  hero: {
    heading: string;
    paragraph: string;
    image: string;
  };
  // TODO(content): The live page has no actual case studies. Prepared for future entries.
  caseStudies: CaseStudyItem[];
}

export const caseStudiesContent: CaseStudiesContent = {
  seo: {
    title: "Case Studies | Contentify",
    description:
      "We are a 360 degree data-driven performance marketing company and drive digital for India's leading clients using data algorithms.",
  },
  hero: {
    heading: "Case Studies",
    paragraph:
      "We are a 360 degree data-driven performance marketing company and drive digital for India's leading clients using data algorithms.",
    image: "/images/case-hero.jpg",
  },
  caseStudies: [],
};
