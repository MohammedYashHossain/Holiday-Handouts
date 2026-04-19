export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  aspect: "landscape" | "portrait" | "square";
};

/**
 * Gallery items — replace with real event photography in /public/gallery/.
 * Until then, we use curated Unsplash placeholders (non-branded scenes).
 */
export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773f?auto=format&fit=crop&w=1400&q=80",
    alt: "Volunteers organizing boxes of food for community distribution",
    caption: "Community distribution day — teamwork at the heart",
    aspect: "landscape",
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=1200&q=80",
    alt: "Hands passing a bag of groceries",
    caption: "Hand to hand — essentials delivered with dignity",
    aspect: "portrait",
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1593113598338-c288bb5f331f?auto=format&fit=crop&w=1200&q=80",
    alt: "Stacks of canned goods ready for packing",
    caption: "Prepared with care — pantry staples staged for packing",
    aspect: "square",
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1469571486291-7ef37a196509?auto=format&fit=crop&w=1400&q=80",
    alt: "Volunteers smiling while organizing donations",
    caption: "Student energy — Rutgers roots, statewide reach",
    aspect: "landscape",
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1594708767778-8d8d02190281?auto=format&fit=crop&w=1200&q=80",
    alt: "Winter clothing folded for donation",
    caption: "Warmth kits — layers for cold nights",
    aspect: "portrait",
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1593113598338-f94e05962f43?auto=format&fit=crop&w=1100&q=80",
    alt: "Boxes filled with holiday gifts",
    caption: "Gift bags — small delights, big relief",
    aspect: "square",
  },
  {
    id: "g7",
    src: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1400&q=80",
    alt: "Community members gathering outdoors",
    caption: "Neighbors meeting neighbors — dignity in the details",
    aspect: "landscape",
  },
  {
    id: "g8",
    src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80",
    alt: "Children's toys arranged for a holiday drive",
    caption: "Kids’ gifts — books, toys, and bright surprises",
    aspect: "portrait",
  },
];
