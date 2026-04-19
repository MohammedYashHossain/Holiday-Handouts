import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Mission",
  description:
    "Holiday Handouts is a student-founded New Jersey nonprofit built on compassion, direct service, and neighbor-to-neighbor care across the Garden State.",
};

export default function AboutPage() {
  return (
    <div className="border-b border-emerald-950/10 bg-gradient-to-b from-emerald-50/45 to-white">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
            About Holiday Handouts
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-emerald-950 sm:text-5xl">
            Built by students. Accountable to neighbors. Rooted in New Jersey.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-emerald-950/78">
            Holiday Handouts began where many good things begin—in conversation between
            friends who shared a roof and a conviction: no one should feel invisible
            when they are struggling to eat, stay warm, or give their kids a moment of
            joy during the holidays.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-6" delay={0.06}>
            <h2 className="font-heading text-2xl font-semibold text-emerald-950">
              Our mission
            </h2>
            <p className="mt-4 text-base leading-relaxed text-emerald-950/78">
              We exist to shrink the distance between generosity and need—especially where
              poverty makes the basics feel out of reach. Through food distributions,
              essentials kits, gift bags, and drives for children, we aim to deliver relief
              that honors dignity: eye contact, warmth, and practical support people can
              carry home the same day.
            </p>
            <p className="mt-5 text-base leading-relaxed text-emerald-950/78">
              While our roots trace back to Newark-area outreach and Rutgers student
              leadership, our horizon is statewide. New Jersey is a constellation of
              neighborhoods—each with different pressures—so we listen first, partner
              widely, and keep learning from the families we serve.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.1}>
            <div className="rounded-[2rem] border border-emerald-950/10 bg-white/85 p-8 shadow-sm shadow-emerald-950/5 backdrop-blur-sm">
              <h2 className="font-heading text-2xl font-semibold text-emerald-950">
                What we believe
              </h2>
              <ul className="mt-6 space-y-4 text-base leading-relaxed text-emerald-950/78">
                <li>
                  <span className="font-semibold text-emerald-950">Compassion scales.</span>{" "}
                  Small teams can move mountains when logistics are respectful and volunteers
                  are trained to lead with kindness.
                </li>
                <li>
                  <span className="font-semibold text-emerald-950">
                    Listening is logistics.
                  </span>{" "}
                  When neighbors tell us what would help, we adapt—especially as we expand
                  storytelling through Community Voices moments like our Jersey City reel.
                </li>
                <li>
                  <span className="font-semibold text-emerald-950">
                    Partnership multiplies impact.
                  </span>{" "}
                  Schools, pantries, and grassroots organizations help us stretch resources
                  farther—without losing the human handshake at the center.
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <div className="mt-16 rounded-[2rem] border border-emerald-950/10 bg-gradient-to-br from-emerald-700 via-emerald-700 to-emerald-900 p-[1px] shadow-xl shadow-emerald-950/15">
            <div className="rounded-[calc(2rem-1px)] bg-[var(--surface)] px-8 py-10">
              <p className="max-w-3xl text-base leading-relaxed text-emerald-950/78">
                {siteConfig.universityTie} If you are a donor, volunteer, or partner, you are
                not “supporting a project”—you are widening a circle of care that begins on
                campus and extends into winter nights, classroom mornings, and holiday
                tables across {siteConfig.regionFocus}.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-2xl px-8">
                  <Link href="/get-involved">Join the movement</Link>
                </Button>
                <Button asChild variant="secondary" size="lg" className="rounded-2xl px-8">
                  <Link href="/donate">Fuel the mission</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
