export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  group: "founder" | "leadership" | "coordinator" | "volunteer";
  featured?: boolean;
  /** Optional headshot placed in `public/` — e.g. `/team/mohammed.jpg` */
  photoUrl?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
};

/**
 * Team directory — add `photoUrl` when headshots are uploaded to `/public/team/`.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "justin-boisvert",
    name: "Justin Boisvert",
    role: "Director of Finance",
    bio: "Keeps our mission sustainable—budgets, receipts, and the careful math that turns generosity into more meals and more moments of relief.",
    group: "founder",
    featured: true,
  },
  {
    id: "alexander-khapchik",
    name: "Alexander Khapchik",
    role: "Executive Director of Operations",
    bio: "Runs the engine room—logistics, volunteer coordination, and the on-the-ground rhythm that makes distributions calm, safe, and human.",
    group: "founder",
    featured: true,
  },
  {
    id: "mohammed-hossain",
    name: "Mohammed Hossain",
    role: "IT Director / Digital Management",
    bio: "Shapes how we show up online—making information clear, donations easy, and community stories easy to share.",
    group: "founder",
    featured: true,
  },
  {
    id: "andrew-mcloone",
    name: "Andrew McLoone",
    role: "Social Media & Marketing",
    bio: "Captures the voices behind the work—story-driven posts that invite partners, volunteers, and neighbors into the movement.",
    group: "founder",
    featured: true,
  },
  {
    id: "estyben-fernandez",
    name: "Estyben Fernandez",
    role: "Chief Outreach Officer",
    bio: "Builds bridges with schools, sponsors, and neighborhood leaders—so tables get longer and support reaches farther.",
    group: "leadership",
  },
  {
    id: "tanish-raha",
    name: "Tanish Raha",
    role: "Event Coordinator",
    bio: "Helps translate plans into schedules, signage, and hospitality that welcomes every neighbor with respect.",
    group: "coordinator",
  },
  {
    id: "ishan-vashist",
    name: "Ishan Vashist",
    role: "Event Coordinator",
    bio: "Supports field setup, volunteer flow, and the small details that keep lines moving and dignity centered.",
    group: "coordinator",
  },
  {
    id: "haani-khan",
    name: "Haani Khan",
    role: "Event Coordinator",
    bio: "Coordinates day-of outreach and station support—meeting organizers, partners, and families with clarity and care.",
    group: "coordinator",
  },
  {
    id: "tushar-r",
    name: "Tushar R.",
    role: "Volunteer",
    bio: "Shows up consistently—loading, greeting, and making sure the first face you see feels like community, not bureaucracy.",
    group: "volunteer",
  },
  {
    id: "jacob-g",
    name: "Jacob G.",
    role: "Volunteer",
    bio: "Supports distributions with patience and hustle—especially during high-traffic moments when kindness needs to stay organized.",
    group: "volunteer",
  },
  {
    id: "hala-c",
    name: "Hala C.",
    role: "Volunteer",
    bio: "Helps guests feel seen—listening first, handing off second.",
    group: "volunteer",
  },
  {
    id: "ayaan-c",
    name: "Ayaan C.",
    role: "Volunteer",
    bio: "Energy where it counts—unpacking, packing, and steady encouragement for teammates.",
    group: "volunteer",
  },
  {
    id: "oheen-r",
    name: "Oheen R.",
    role: "Volunteer",
    bio: "Keeps stations stocked and spirits high—a quiet backbone on busy days.",
    group: "volunteer",
  },
  {
    id: "ilan-k",
    name: "Ilan K.",
    role: "Volunteer",
    bio: "Shows up ready to learn, lift, and lighten the load for neighbors waiting in line.",
    group: "volunteer",
  },
  {
    id: "sophia-s",
    name: "Sophia S.",
    role: "Volunteer",
    bio: "Brings warmth to greetings and gratitude to goodbye—because dignity is also how you are waved off.",
    group: "volunteer",
  },
];
