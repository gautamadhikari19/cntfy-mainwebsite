export interface WhyUsContent {
  seo: {
    title: string;
    description: string;
  };
  hero: {
    heading: string;
    paragraphs: string[];
    image?: string;
  };
  ourStory: {
    heading: string;
    paragraphs: string[];
    image: string;
  };
  whatWeBelieve: {
    heading: string;
    paragraphs: string[];
    image: string;
  };
}

export const whyUsContent: WhyUsContent = {
  seo: {
    title: "Why Us | Contentify",
    description:
      "Discover the best performance marketing agency in India, Contentify. Our data-driven solutions drive real results for our clients. Learn about our story and mission today.",
  },
  hero: {
    heading: "Mission We Hold",
    paragraphs: [
      "Our mission at Contentify is to empower businesses with data-driven, performance-focused digital marketing solutions.",
      "We strive to drive real results and maximize ROI for our clients, using AI and cutting-edge technology.",
    ],
    image: "/images/why-hero.jpg",
  },
  ourStory: {
    heading: "Our Story",
    paragraphs: [
      "Our story begins in 2018, with a simple goal in mind: to revolutionize the way businesses approach digital marketing.",
      "We saw the immense potential that data and technology held in driving growth and success in the online world, and they set out to create an agency that would harness this power to help businesses achieve their goals.",
      "Since our founding, we have remained dedicated to our mission of providing innovative, data-driven solutions for many businesses.",
      "With a focus on delivering measurable results and maximizing ROI for our clients, we have earned a reputation for delivering the highest quality services and exceptional customer support.",
    ],
    image: "/images/story.jpg",
  },
  whatWeBelieve: {
    heading: "What We Believe",
    paragraphs: [
      "At Contentify, we understand that in the fast-paced world of digital marketing, staying ahead of the curve can be challenging.",
      "That's why we're dedicated to providing innovative and data-driven solutions to help businesses achieve their marketing goals.",
      "Our team of experts is equipped with the latest technology and access to vast amounts of data, allowing us to create custom strategies that deliver measurable results.",
      "We're not just focused on driving sales and boosting online presence - we're also passionate about empowering our clients with the knowledge and tools they need to succeed in the digital world.",
      "Whether it's through our comprehensive services or educational resources, we're here to support our clients every step of the way.",
      "Our mission is simple: to help businesses thrive in the digital age by providing the best performance marketing solutions.",
      "We believe in the power of data, technology, and creativity to drive real results, and we're committed to delivering these results to our clients.",
      "Join us on the journey to digital success and see the impact that effective marketing can have on your business!",
    ],
    image: "/images/believe.jpg",
  },
};
