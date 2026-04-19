"use client";

import { Apple, Backpack, Gift, Sparkles } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { programs } from "@/data/programs";
import type { ProgramItem } from "@/data/programs";
import { cn } from "@/lib/utils";

const iconMap = {
  apple: Apple,
  backpack: Backpack,
  gift: Gift,
  sparkles: Sparkles,
} satisfies Record<ProgramItem["icon"], typeof Apple>;

export function ProgramGrid() {
  return (
    <section id="programs" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
            Programs
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl">
            What we bring to the block—thoughtfully, consistently, together.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-emerald-950/75">
            Each program is designed to reduce friction for families: fewer hoops,
            clearer communication, and volunteers who treat every interaction as part
            of the mission—not the paperwork.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {programs.map((program, index) => {
          const Icon = iconMap[program.icon];
          return (
            <Reveal key={program.title} delay={index * 0.06}>
              <Card className="group h-full overflow-hidden bg-gradient-to-b from-white to-emerald-50/35 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-950/10">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-emerald-600/10 text-emerald-800 ring-1 ring-emerald-600/15 transition-colors group-hover:bg-emerald-600/15">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <CardTitle className="text-lg">{program.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-sm leading-relaxed">
                    {program.description}
                  </CardDescription>
                  <div
                    className={cn(
                      "mt-5 h-1 w-full rounded-full bg-gradient-to-r from-emerald-600/0 via-emerald-600/35 to-emerald-600/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                    )}
                  />
                </CardContent>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
