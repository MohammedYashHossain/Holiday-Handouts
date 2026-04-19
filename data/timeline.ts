export type TimelineEvent = {
  id: string;
  dateLabel: string;
  sortKey: string;
  title: string;
  city: string;
  description: string;
  partner?: string;
  recapUrl?: string;
};

/**
 * Impact timeline — add `recapUrl` when you publish blog posts or Instagram highlights.
 */
export const timelineEvents: TimelineEvent[] = [
  {
    id: "2024-11-initiative",
    dateLabel: "November 2024",
    sortKey: "2024-11-01",
    title: "Holiday Handouts takes shape",
    city: "Newark, NJ",
    description:
      "A small group of Rutgers roommates turns a shared value—showing up for neighbors—into an initiative built for the holiday season and beyond.",
  },
  {
    id: "2024-12-newark-penn",
    dateLabel: "December 19, 2024",
    sortKey: "2024-12-19",
    title: "Distribution at Newark Penn Station",
    city: "Newark, NJ",
    description:
      "More than 300 meals, gift bags, clothing, and essentials go out alongside community care—proof that speed and compassion can coexist.",
  },
  {
    id: "2025-03-independence-pantree",
    dateLabel: "March 18, 2025",
    sortKey: "2025-03-18",
    title: "St. Patrick’s weekend with Project Pantree",
    city: "Newark, NJ",
    description:
      "Independence Park becomes a meeting point for connection: hundreds of goods distributed—and a joyful collaboration with Project Pantree.",
    partner: "Project Pantree",
  },
  {
    id: "2025-08-back-to-school",
    dateLabel: "August 21, 2025",
    sortKey: "2025-08-21",
    title: "School essentials with Community Care Partners NJ",
    city: "Newark, NJ",
    description:
      "Partnering with Community Care Partners NJ and Newark Public Schools to equip K–12 students with essentials for a confident start to the year.",
    partner: "Community Care Partners NJ · Newark Public Schools",
  },
  {
    id: "2025-10-jersey-city-halloween",
    dateLabel: "October 26, 2025",
    sortKey: "2025-10-26",
    title: "Jersey City Halloween outreach",
    city: "Jersey City, NJ",
    description:
      "Side-by-side with Project Pantree—non-perishables, essentials, snacks, and seasonal treats shared with families and neighbors.",
    partner: "Project Pantree",
    recapUrl: "https://www.instagram.com/holidayhandouts/",
  },
];
