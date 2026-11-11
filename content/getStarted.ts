export interface GetStartedContent {
  seo: {
    title: string;
    description: string;
  };
  intro: {
    heading: string;
    paragraphs: string[];
    image: string;
  };
  form: {
    fields: {
      firstName: string;
      lastName: string;
      email: string;
      company: string;
      phone: string;
      jobTitle: string;
    };
    submitLabel: string;
    successMessage: string;
  };
}

export const getStartedContent: GetStartedContent = {
  seo: {
    title: "Contact Now | Contentify",
    description:
      "Get started with Contentify, a leading performance marketing agency. Schedule a free consultation for data-driven results.",
  },
  intro: {
    heading: "Get Started With Contentify",
    paragraphs: [
      "Welcome to Contentify, a leading performance marketing agency that helps businesses like yours drive growth and achieve their digital marketing goals.",
      "With a focus on data-driven results and a team of experienced professionals, we're here to help you succeed in today's rapidly changing digital landscape.",
      "Fill out our contact form or call us to schedule a free consultation. Our team will be in touch to discuss your specific needs and how we can help.",
    ],
    image: "/images/contact.jpg",
  },
  form: {
    fields: {
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email",
      company: "Company",
      phone: "Phone",
      jobTitle: "Job Title",
    },
    submitLabel: "Submit",
    successMessage: "Thanks for submitting!",
  },
};
