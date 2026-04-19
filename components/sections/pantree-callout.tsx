"use client";

import { HeartHandshake } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

export function PantreeCallout() {
  const partnerUrl = siteConfig.partnerPantree.url;

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-emerald-950/10 bg-gradient-to-br from-emerald-700 via-emerald-700 to-emerald-900 p-[1px] shadow-xl shadow-emerald-950/15">
          <div className="rounded-[calc(2rem-1px)] bg-[color-mix(in_oklab,var(--surface)_92%,transparent)] px-6 py-10 backdrop-blur-md sm:px-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-600/10 px-3 py-1 text-xs font-semibold text-emerald-900 ring-1 ring-emerald-600/15">
                  <HeartHandshake className="size-4 text-emerald-700" aria-hidden />
                  Collaboration spotlight
                </div>
                <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl">
                  Stronger together with {siteConfig.partnerPantree.name}.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-emerald-950/78">
                  {siteConfig.partnerPantree.summary} From seasonal celebrations to
                  essentials-rich pop-ups, our collaborations expand reach while keeping
                  neighbors at the center.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:items-end">
                <Button asChild size="lg" className="rounded-2xl px-8">
                  <Link href="/impact">See the timeline</Link>
                </Button>
                {partnerUrl ? (
                  <Button asChild variant="secondary" size="lg" className="rounded-2xl px-8">
                    <a href={partnerUrl} target="_blank" rel="noreferrer">
                      Visit partner
                    </a>
                  </Button>
                ) : (
                  <p className="max-w-xs text-right text-xs text-emerald-950/60">
                    Add `partnerPantree.url` in <code className="font-mono text-[0.75rem]">data/site.ts</code> when ready.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
