"use client";

import { Reveal } from "@/components/motion/reveal";
import { InstagramBrandIcon } from "@/components/icons/brands";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

export function InstagramStrip() {
  return (
    <section className="border-t border-emerald-950/10 bg-gradient-to-b from-white to-emerald-50/40">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-14 sm:flex-row sm:items-center sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
            Stay close to the work
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-emerald-950">
            Follow along on Instagram.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-emerald-950/75">
            Event dates, behind-the-scenes reels, needs lists, and volunteer spotlights
            land here first—because transparency should feel as friendly as the work itself.
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <Button asChild size="lg" className="rounded-2xl px-8">
            <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">
              <InstagramBrandIcon className="size-5" />
              @{siteConfig.instagramHandle}
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
