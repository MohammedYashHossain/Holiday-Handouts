"use client";

import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Reveal } from "@/components/motion/reveal";
import { impactStats } from "@/data/stats";

export function StatsStrip() {
  return (
    <section className="border-y border-emerald-950/10 bg-gradient-to-r from-emerald-600/[0.07] via-white to-amber-300/[0.18]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
              Impact snapshots
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl">
              Numbers tell part of the story—the rest is in handshakes and hugs.
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-emerald-950/70">
              Edit figures anytime in{" "}
              <code className="rounded-md bg-emerald-600/10 px-1.5 py-0.5 font-mono text-xs text-emerald-900">
                data/stats.ts
              </code>
              .
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {impactStats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.05}>
              <div className="rounded-2xl border border-emerald-950/10 bg-white/80 p-6 shadow-sm shadow-emerald-950/5 backdrop-blur-sm">
                <div className="font-heading text-4xl font-semibold text-emerald-950 sm:text-5xl">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-emerald-950/70">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
