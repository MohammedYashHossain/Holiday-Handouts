import type { Metadata } from "next";

import { CommunityVoices } from "@/components/sections/community-voices";
import { CtaTrio } from "@/components/sections/cta-trio";
import { HomeHero } from "@/components/sections/home-hero";
import { HomeIntro } from "@/components/sections/home-intro";
import { InstagramStrip } from "@/components/sections/instagram-strip";
import { PantreeCallout } from "@/components/sections/pantree-callout";
import { ProgramGrid } from "@/components/sections/program-grid";
import { StatsStrip } from "@/components/sections/stats-strip";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Home",
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} — kindness, essentials, and joy across New Jersey`,
    description: siteConfig.description,
    url: siteConfig.url,
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <PantreeCallout />
      <ProgramGrid />
      <StatsStrip />
      <CommunityVoices />
      <CtaTrio />
      <InstagramStrip />
    </>
  );
}
