export interface ContactContent {
  seo: {
    title: string;
    description: string;
  };
  intro: {
    heading: string;
    description: string;
    image: string;
    phoneLabel: string;
    phoneNumber: string;
    phoneHref: string;
    emailLabel: string;
    emailAddress: string;
    socialMediaLabel: string;
  };
  form: {
    fields: {
      firstName: string;
      lastName: string;
      email: string;
      phone: string;
      message: string;
    };
    submitLabel: string;
    successMessage: string;
  };
  visitUs: {
    heading: string;
    description: string;
    addressHeading: string;
    address: string;
    openingHoursHeading: string;
    openingHours: string;
    mapQuery: string;
  };
}

export const contactContent: ContactContent = {
  seo: {
    title: "Contact Us | Contentify",
    description:
      "Get in touch with Contentify, India's leading performance marketing agency. Reach our expert team for data-driven digital solutions.",
  },
  intro: {
    heading: "Welcome",
    description:
      "We would love to hear from you and learn more about how we can help you achieve your marketing goals. If you have any questions or comments, please feel free to fill out the form below. Our team of experts will get back to you as soon as possible.",
    image: "/images/contact.jpg",
    phoneLabel: "Phone",
    phoneNumber: "+91-7892499027",
    phoneHref: "tel:+917892499027",
    emailLabel: "Email",
    emailAddress: "info@contentify.co.in",
    socialMediaLabel: "Social Media",
  },
  form: {
    fields: {
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email",
      phone: "Phone",
      message: "Message",
    },
    submitLabel: "Send",
    successMessage: "Thanks for submitting!",
  },
  visitUs: {
    heading: "Visit Us",
    description:
      "Discover the power of performance marketing at Contentify. Visit us today and experience the best in data-driven, results-oriented digital solutions. From influencer marketing to programmatic media, our team of experts is dedicated to helping your business succeed in the online world.",
    addressHeading: "Address",
    address: "1030, Sector 40, Gurugram, Haryana 122001",
    openingHoursHeading: "Opening Hours",
    openingHours: "Mon - Fri 9:00 am – 8:00 pm · Saturday 9:00 am – 7:00 pm · Sunday Closed",
    mapQuery: "1030, Sector 40, Gurugram, Haryana 122001",
  },
};
