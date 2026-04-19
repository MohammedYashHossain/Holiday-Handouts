import type { Metadata } from "next";
import Link from "next/link";

import { ImpactTimeline } from "@/components/impact/timeline";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Impact & Timeline",
  description:
    "Explore Holiday Handouts distributions, collaborations, and partner spotlights across New Jersey—from Newark to Jersey City and beyond.",
};

export default function ImpactPage() {
  return (
    <div className="border-b border-emerald-950/10 bg-gradient-to-b from-white to-emerald-50/35">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
            Impact timeline
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-emerald-950 sm:text-5xl">
            Milestones from our first season—and the through-lines that stay constant.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-emerald-950/78">
            We measure success in meals moved, essentials delivered, and partnerships
            formed—but the story is also in the returning volunteers, the neighbors who know
            our names, and the organizations who trust us with their communities.
          </p>
        </Reveal>

        <div className="mt-14">
          <ImpactTimeline />
        </div>

        <Reveal delay={0.12}>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-emerald-950/10 bg-white/85 px-8 py-8 shadow-sm shadow-emerald-950/5 backdrop-blur-sm sm:flex-row sm:items-center">
            <div>
              <p className="font-heading text-xl font-semibold text-emerald-950">
                Want the next milestone to include your neighborhood?
              </p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-emerald-950/75">
                Add future events to{" "}
                <code className="rounded-md bg-emerald-600/10 px-1.5 py-0.5 font-mono text-xs">
                  data/timeline.ts
                </code>{" "}
                as dates lock in—your site will update automatically.
              </p>
            </div>
            <Button asChild size="lg" className="rounded-2xl px-8">
              <Link href="/contact">Plan a conversation</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
