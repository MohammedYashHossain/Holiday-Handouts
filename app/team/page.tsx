import type { Metadata } from "next";

import { Reveal } from "@/components/motion/reveal";
import { TeamGrid } from "@/components/team/team-grid";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the Holiday Handouts volunteers and leaders bringing food, essentials, and joy to New Jersey neighborhoods.",
};

export default function TeamPage() {
  return (
    <div className="border-b border-emerald-950/10 bg-white">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
            People behind the mission
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-emerald-950 sm:text-5xl">
            Meet the crew making kindness logistical—and deeply human.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-emerald-950/78">
            Holiday Handouts started as a roommate-sized dream and grew into a volunteer
            network anchored by founders who handle finance, operations, outreach, digital
            storytelling, and everything in between. {siteConfig.universityTie}
          </p>
        </Reveal>

        <div className="mt-14">
          <TeamGrid />
        </div>
      </section>
    </div>
  );
}
