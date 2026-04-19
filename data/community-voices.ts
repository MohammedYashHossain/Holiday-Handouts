/**
 * Community Voices — embed your Instagram reel and refresh quotes after each event.
 * `reelEmbedPath`: paste the reel ID from Instagram (from instagram.com/reel/<ID>/).
 */
export const communityVoices = {
  eyebrow: "Community Voices",
  title: "What Jersey City wants to see",
  subtitle:
    "Listening is part of leadership. Our first Community Voices reel meets Jersey City residents where they are—capturing hopes for safer streets, stronger neighborhoods, and a city that keeps investing in people.",
  listeningMessage:
    "Holiday Handouts is built on distribution days—and on dialogue. When neighbors speak, we take notes: the same hands that pack meals also hold space for ideas, frustrations, and dreams for the city we share.",
  reelEmbedPath:
    process.env.NEXT_PUBLIC_INSTAGRAM_REEL_PATH ?? "REEL_ID_REPLACE_ME",
  reelPermalink:
    process.env.NEXT_PUBLIC_INSTAGRAM_REEL_URL ??
    "https://www.instagram.com/holidayhandouts/reels/",
  quotes: [
    {
      id: "q1",
      quote:
        "We want investment that shows up after the ribbon-cutting—parks kept clean, programs kept funded.",
      attribution: "Jersey City neighbor",
    },
    {
      id: "q2",
      quote:
        "Safety isn’t only patrol cars—it’s lighting, youth opportunities, and trusted community spaces.",
      attribution: "Local resident",
    },
    {
      id: "q3",
      quote:
        "Let’s celebrate our small businesses—they’re how the block stays human.",
      attribution: "Community voice",
    },
  ] as const,
};
