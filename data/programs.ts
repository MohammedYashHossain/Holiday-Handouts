export type ProgramItem = {
  title: string;
  description: string;
  /** Maps to icons in `ProgramGrid` — apple | backpack | gift | sparkles */
  icon: "apple" | "backpack" | "gift" | "sparkles";
};

export const programs: ProgramItem[] = [
  {
    title: "Food Distribution",
    description:
      "Nutritious meals and pantry staples—organized through drives and pop-up distributions so families do not have to choose between rent and dinner.",
    icon: "apple",
  },
  {
    title: "Essential Needs Kits",
    description:
      "Hygiene items, warmth layers, and everyday essentials bundled with dignity—built for real households and real winters in New Jersey.",
    icon: "backpack",
  },
  {
    title: "Gift Bags",
    description:
      "Thoughtfully assembled bags with essentials, snacks, and small seasonal touches—delivered person-to-person, not box-to-curb.",
    icon: "gift",
  },
  {
    title: "Gift Drives for Children",
    description:
      "Books, toys, and meaningful surprises collected through campus-and-community drives—because joy should still feel abundant during the holidays.",
    icon: "sparkles",
  },
];
