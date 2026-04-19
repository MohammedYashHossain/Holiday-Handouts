"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 56]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b border-emerald-950/10 bg-[radial-gradient(circle_at_12%_18%,color-mix(in_oklab,var(--accent-soft)_92%,transparent),transparent_42%),radial-gradient(circle_at_82%_10%,color-mix(in_oklab,var(--accent-warm)_86%,transparent),transparent_46%),linear-gradient(to_bottom,var(--surface),color-mix(in_oklab,var(--surface)_82%,white))]"
    >
      <div className="pointer-events-none absolute inset-x-0 -top-40 h-80 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--leaf)_38%,transparent),transparent)] blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:pb-24 lg:pt-16">
        <motion.div style={{ y }} className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-950/10 bg-white/70 px-3 py-1 text-xs font-semibold text-emerald-900 shadow-sm shadow-emerald-950/5"
          >
            <Sparkles className="size-3.5 text-emerald-700" aria-hidden />
            Student-founded · New Jersey heart · Community-first
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-heading text-4xl font-semibold tracking-tight text-emerald-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
          >
            Give like neighbors should:{" "}
            <span className="bg-gradient-to-r from-emerald-700 to-emerald-600 bg-clip-text text-transparent">
              food, essentials, and joy
            </span>{" "}
            across New Jersey.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-emerald-950/78"
          >
            {siteConfig.tagline} We mobilize volunteers to deliver dignified support where it is needed most—especially during the holidays—without losing the warmth of real human connection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button asChild size="lg" className="rounded-2xl px-7">
              <a href={siteConfig.donationUrl} target="_blank" rel="noreferrer">
                Support the mission
                <ArrowRight className="size-4" aria-hidden />
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg" className="rounded-2xl px-7">
              <Link href="/get-involved">Volunteer</Link>
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.26 }}
            className="mt-6 text-sm text-emerald-950/60"
          >
            Rooted at Rutgers · Serving {siteConfig.regionFocus.toLowerCase()}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="relative rounded-[2rem] border border-emerald-950/10 bg-white/75 p-6 shadow-xl shadow-emerald-950/10 backdrop-blur-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800/70">
                  Next moment of impact
                </p>
                <p className="mt-2 font-heading text-xl font-semibold text-emerald-950">
                  Built for neighborhoods—not bulletins.
                </p>
              </div>
              <div className="rounded-2xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white shadow-md shadow-emerald-900/15">
                NJ-wide
              </div>
            </div>

            <ul className="mt-6 space-y-4 text-sm text-emerald-950/78">
              <li className="flex gap-3 rounded-2xl bg-emerald-600/5 px-4 py-3 ring-1 ring-emerald-600/10">
                <span className="mt-0.5 size-2 rounded-full bg-emerald-600" />
                <span>
                  Distributions designed for dignity—clear signage, respectful lines, volunteers trained to listen.
                </span>
              </li>
              <li className="flex gap-3 rounded-2xl bg-white/70 px-4 py-3 ring-1 ring-emerald-950/10">
                <span className="mt-0.5 size-2 rounded-full bg-amber-400" />
                <span>
                  Collaborations that multiply impact—school partners, pantries, and grassroots orgs across the Garden State.
                </span>
              </li>
              <li className="flex gap-3 rounded-2xl bg-white/70 px-4 py-3 ring-1 ring-emerald-950/10">
                <span className="mt-0.5 size-2 rounded-full bg-emerald-700" />
                <span>
                  Joy with accountability—tracked supplies, thankful transparency, and neighbor-first storytelling.
                </span>
              </li>
            </ul>

            <div className="mt-7 rounded-2xl border border-dashed border-emerald-700/25 bg-emerald-50/60 p-4 text-sm text-emerald-950/75">
              Follow{" "}
              <a
                className="font-semibold text-emerald-800 underline-offset-4 hover:underline"
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                @{siteConfig.instagramHandle}
              </a>{" "}
              for dates, needs lists, and volunteer shout-outs.
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-10 -left-10 -z-10 size-56 rounded-full bg-emerald-400/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-12 top-10 -z-10 size-56 rounded-full bg-amber-300/25 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
