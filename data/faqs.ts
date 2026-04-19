export type FaqItem = {
  question: string;
  answer: string;
};

export const donateFaqs: FaqItem[] = [
  {
    question: "Where does my donation go?",
    answer:
      "Gifts fuel the line items communities feel first: meals, essentials kits, children’s gifts, transportation for supplies, and event logistics that keep distributions safe and dignified.",
  },
  {
    question: "Is Holiday Handouts affiliated with Rutgers?",
    answer:
      "We’re student-founded and volunteer-powered with strong Rutgers roots—but we operate as an independent nonprofit community focused on impact across New Jersey.",
  },
  {
    question: "Do you issue tax documentation for gifts?",
    answer:
      "We’re working to post the most current tax information on our donation platform. For specific questions, email us and we’ll connect you with the right documentation as it becomes available.",
  },
  {
    question: "Can I donate items instead of money?",
    answer:
      "Yes—follow our Instagram for live needs lists (seasonal coats, pantry staples, hygiene, kids’ books). Email us if you represent a business with a large in-kind gift so we can coordinate pickup windows.",
  },
];

export const contactFaqs: FaqItem[] = [
  {
    question: "How fast will you reply?",
    answer:
      "We’re a volunteer team balancing classes and community work—most inquiries receive a reply within a few business days.",
  },
  {
    question: "I want to partner on an event—where do I start?",
    answer:
      "Send a note with your organization, ideal dates, neighborhood, and the resources you can bring (space, volunteers, sponsorship, in-kind goods). We’ll explore fit and capacity together.",
  },
];
