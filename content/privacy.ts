export interface PrivacyPolicyContent {
  seo: {
    title: string;
    description: string;
  };
  title: string;
  lastUpdated: string;
  sections: Array<{
    id: string;
    title: string;
    content: string[];
    subsections?: Array<{
      title: string;
      items: string[];
    }>;
  }>;
  closingNote: string;
}

export const privacyPolicyContent: PrivacyPolicyContent = {
  seo: {
    title: "Privacy Policy | Contentify",
    description:
      "Privacy Policy for Contentify Technology Pvt Ltd. Learn how we collect, use, and protect your information.",
  },
  title: "Privacy Policy",
  lastUpdated: "Last Updated: 21-08-2023",
  sections: [
    {
      id: "information-we-collect",
      title: "1. Information We Collect:",
      content: [
        "We may collect various types of information, both personal and non-personal, when you use our Website. The information we collect includes:",
      ],
      subsections: [
        {
          title: "1.1 Personal Information:",
          items: [
            "Contact Information: When you use the contact form on our Website, we collect your name, email address, phone number, and any other information you provide to us.",
            // TODO(content): The privacy policy mentions a chatbot but the current site has no visible chatbot. Kept verbatim.
            "Chatbot Interactions: If you interact with our chatbot, we collect the information you provide during the conversation.",
          ],
        },
        {
          title: "1.2 Non-Personal Information:",
          items: [
            "Usage Data: We may collect non-personal information about how you interact with our Website, such as your IP address, browser type, device type, operating system, and browsing activities.",
          ],
        },
      ],
    },
    {
      id: "use-of-collected-information",
      title: "2. Use of Collected Information:",
      content: [
        "We use the collected information for various purposes, including but not limited to:",
        "• Responding to your inquiries submitted through the contact form.",
        "• Providing customer support and assistance.",
        "• Improving and optimizing our Website and services.",
        "• Sending you promotional materials or updates about our services if you have given us consent to do so.",
      ],
    },
    {
      id: "disclosure-of-information",
      title: "3. Disclosure of Information:",
      content: [
        "We may disclose your personal information in the following circumstances:",
        "• Service Providers: We may share your information with trusted third-party service providers who assist us in operating our Website and providing services.",
        "• Legal Compliance: We may disclose information if required by law or in response to valid legal requests.",
        "• Business Transfers: In the event of a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred to the acquiring entity.",
      ],
    },
    {
      id: "cookies-and-tracking",
      title: "4. Cookies and Tracking Technologies:",
      content: [
        "We use cookies and similar tracking technologies to enhance your browsing experience and collect usage data. You can control the use of cookies through your browser settings.",
      ],
    },
    {
      id: "security",
      title: "5. Security:",
      content: [
        "We implement reasonable security measures to protect your information from unauthorized access, disclosure, alteration, or destruction.",
      ],
    },
    {
      id: "your-choices",
      title: "6. Your Choices:",
      content: [
        "You have the right to access, update, or delete your personal information that we hold. You can also opt out of receiving promotional communications from us at any time.",
      ],
    },
    {
      id: "third-party-links",
      title: "7. Third-Party Links:",
      content: [
        "Our Website may contain links to third-party websites. This Privacy Policy does not apply to those websites. We recommend reviewing the privacy policies of any linked websites before providing them with your personal information.",
      ],
    },
    {
      id: "childrens-privacy",
      title: "8. Children's Privacy:",
      content: [
        "Our Website is not intended for use by children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe that your child has provided us with their personal information, please contact us to have it removed.",
      ],
    },
    {
      id: "changes-to-privacy-policy",
      title: "9. Changes to Privacy Policy:",
      content: [
        "We may update this Privacy Policy from time to time. Any changes will be effective when posted on this page.",
      ],
    },
    {
      id: "contact-us",
      title: "10. Contact Us:",
      content: [
        "If you have any questions or concerns about this Privacy Policy or our practices, please contact us at info@contentify.co.in.",
      ],
    },
  ],
  closingNote:
    "By using our Website, you acknowledge that you have read and understood this Privacy Policy and agree to its terms.",
};
