/**
 * Site-wide configuration — update links, handles, and SEO defaults here.
 */
export const siteConfig = {
  name: "Holiday Handouts",
  tagline: "Inspiring kindness and connection through giving.",
  description:
    "Holiday Handouts is a student-founded New Jersey nonprofit delivering food, essentials, and joyful holiday support to underserved communities—with campus roots at Rutgers and statewide heart.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://holidayhandouts.org",
  regionFocus:
    "New Jersey communities—from Newark and Jersey City to neighborhoods statewide",
  universityTie:
    "Founded by Rutgers students and powered by volunteer energy across the Garden State.",

  email: "handoutsholidays@gmail.com",
  instagramHandle: "holidayhandouts",
  instagramUrl: "https://www.instagram.com/holidayhandouts/",

  /** Replace with your live GoFundMe or preferred donation processor URL */
  donationUrl:
    process.env.NEXT_PUBLIC_DONATION_URL ??
    "https://www.gofundme.com/f/holiday-handouts",

  volunteerFormUrl: "https://forms.gle/QS5hEKZCnfncUk7H7",

  partnerPantree: {
    name: "Project Pantree",
    summary:
      "Our recurring collaborators on neighborhood distributions—from seasonal celebrations to essentials events that meet people where they are.",
    url: undefined as string | undefined,
  },

  organizationJsonLd: {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: "Holiday Handouts",
    description:
      "Nonprofit organization serving underserved communities in New Jersey with food, gifts, and essentials.",
    areaServed: {
      "@type": "State",
      name: "New Jersey",
    },
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://holidayhandouts.org",
  },
} as const;
