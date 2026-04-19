"use client";

import { Heart, HandHeart, Rocket } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

const items = [
  {
    title: "Donate",
    description:
      "Fund meals, essentials, toys, and community moments—every gift stretches further because we’re volunteer-led.",
    icon: Heart,
    href: "/donate",
    action: "Give today",
    external: false,
  },
  {
    title: "Volunteer",
    description:
      "Join a crew that packs with precision and greets with warmth—training provided, kindness required.",
    icon: HandHeart,
    href: siteConfig.volunteerFormUrl,
    action: "Volunteer form",
    external: true,
  },
  {
    title: "Partner with us",
    description:
      "Bring your classroom, pantry, faith community, or small business—we’ll design an activation that fits.",
    icon: Rocket,
    href: "/get-involved",
    action: "Explore partnerships",
    external: false,
  },
] as const;

export function CtaTrio() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
      <div className="grid gap-5 lg:grid-cols-3">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={index * 0.06}>
              <div className="flex h-full flex-col rounded-[2rem] border border-emerald-950/10 bg-white/85 p-7 shadow-sm shadow-emerald-950/5 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-950/10">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-emerald-600/10 text-emerald-800 ring-1 ring-emerald-600/15">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-emerald-950">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-emerald-950/75">
                  {item.description}
                </p>
                <div className="mt-6">
                  {item.external ? (
                    <Button asChild className="w-full rounded-2xl sm:w-auto">
                      <a href={item.href} target="_blank" rel="noreferrer">
                        {item.action}
                      </a>
                    </Button>
                  ) : (
                    <Button asChild className="w-full rounded-2xl sm:w-auto">
                      <Link href={item.href}>{item.action}</Link>
                    </Button>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
