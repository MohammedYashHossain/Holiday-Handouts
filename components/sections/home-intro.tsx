"use client";

import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/data/site";

export function HomeIntro() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
              Who we are
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl">
              A nonprofit built by students—and accountable to neighbors.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-emerald-950/78">
              Holiday Handouts exists because dignity should never be seasonal.{" "}
              {siteConfig.universityTie} We focus on{" "}
              <span className="font-semibold text-emerald-950">
                {siteConfig.regionFocus}
              </span>
              —pairing tangible relief with listening, storytelling, and partnerships that last beyond a single distribution day.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-emerald-950/78">
              From Newark to Jersey City—and neighborhoods statewide—we pack with care,
              greet with respect, and measure success in trusted relationships as much as
              meals served.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
