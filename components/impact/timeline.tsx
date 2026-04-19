"use client";

import { MapPin } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { timelineEvents } from "@/data/timeline";

export function ImpactTimeline() {
  const sorted = [...timelineEvents].sort((a, b) =>
    a.sortKey.localeCompare(b.sortKey),
  );

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute left-[11px] top-2 bottom-4 w-px bg-gradient-to-b from-emerald-600/35 via-emerald-600/55 to-emerald-600/25 sm:left-[15px]"
      />

      <ol className="relative space-y-12">
        {sorted.map((event, index) => (
          <Reveal key={event.id} delay={Math.min(index * 0.05, 0.35)}>
            <li className="relative pl-12 sm:pl-16">
              <span className="absolute left-[6px] top-2 flex size-3 items-center justify-center rounded-full bg-emerald-600 ring-[6px] ring-emerald-50 sm:left-[10px]" />

              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
                    {event.dateLabel}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-emerald-950">
                    {event.title}
                  </h3>
                  <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-emerald-950/70">
                    <MapPin className="size-4 text-emerald-700" aria-hidden />
                    {event.city}
                  </p>
                </div>

                <div className="w-full max-w-2xl rounded-[2rem] border border-emerald-950/10 bg-white/85 p-6 shadow-sm shadow-emerald-950/5 backdrop-blur-sm">
                  <p className="text-sm leading-relaxed text-emerald-950/78">
                    {event.description}
                  </p>
                  {event.partner ? (
                    <p className="mt-4 text-sm font-semibold text-emerald-900">
                      Partner spotlight:{" "}
                      <span className="font-semibold text-emerald-950">
                        {event.partner}
                      </span>
                    </p>
                  ) : null}
                  {event.recapUrl ? (
                    <a
                      className="mt-4 inline-flex text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline"
                      href={event.recapUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View recap / highlights
                    </a>
                  ) : null}
                </div>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
