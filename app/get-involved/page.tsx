import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { InstagramBrandIcon } from "@/components/icons/brands";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Volunteer, donate, partner, or sponsor a Holiday Handouts activation serving New Jersey communities.",
};

export default function GetInvolvedPage() {
  return (
    <div className="border-b border-emerald-950/10 bg-gradient-to-b from-emerald-50/45 to-white">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
            Get involved
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-emerald-950 sm:text-5xl">
            Pick your lane—every lane widens the table.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-emerald-950/78">
            Whether you have two hours on a Saturday or a semester-long partnership in mind,
            Holiday Handouts meets you with clear expectations, neighbor-first hospitality,
            and logistics that respect your time.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <Card className="h-full border-emerald-950/10 bg-white/85 shadow-sm shadow-emerald-950/5 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Volunteer</CardTitle>
                <CardDescription>
                  Become a Holiday Helper—setup, greeting, stocking, breakdown, and the “little
                  things” that keep dignity centered.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 sm:flex-row">
                <Button asChild className="rounded-2xl">
                  <a href={siteConfig.volunteerFormUrl} target="_blank" rel="noreferrer">
                    Open volunteer form
                  </a>
                </Button>
                <Button asChild variant="secondary" className="rounded-2xl">
                  <Link href="/contact">Ask a question</Link>
                </Button>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card className="h-full border-emerald-950/10 bg-white/85 shadow-sm shadow-emerald-950/5 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Donate</CardTitle>
                <CardDescription>
                  Fund meals, essentials, toys, and community moments—your gift stretches because
                  we are volunteer-powered.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 sm:flex-row">
                <Button asChild className="rounded-2xl">
                  <a href={siteConfig.donationUrl} target="_blank" rel="noreferrer">
                    Donate now
                  </a>
                </Button>
                <Button asChild variant="secondary" className="rounded-2xl">
                  <Link href="/donate">Learn what gifts support</Link>
                </Button>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.11}>
            <Card className="h-full border-emerald-950/10 bg-white/85 shadow-sm shadow-emerald-950/5 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Partner with us</CardTitle>
                <CardDescription>
                  Pantries, student orgs, faith communities, businesses—let’s design an
                  activation that fits your neighborhood and capacity.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="rounded-2xl">
                  <Link href="/contact">Start a partnership note</Link>
                </Button>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.14}>
            <Card className="h-full border-emerald-950/10 bg-white/85 shadow-sm shadow-emerald-950/5 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Sponsor an event</CardTitle>
                <CardDescription>
                  Sponsorship can cover transportation, bulk supplies, printing, hospitality
                  tents, or cold storage—tell us what you’re excited to fund.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 sm:flex-row">
                <Button asChild className="rounded-2xl">
                  <Link href="/contact">Email sponsorship ideas</Link>
                </Button>
                <Button asChild variant="secondary" className="rounded-2xl">
                  <a href={siteConfig.donationUrl} target="_blank" rel="noreferrer">
                    Donate online
                  </a>
                </Button>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <Reveal delay={0.16}>
          <div className="mt-10 rounded-[2rem] border border-emerald-950/10 bg-white/85 px-8 py-10 shadow-sm shadow-emerald-950/5 backdrop-blur-sm">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-heading text-2xl font-semibold text-emerald-950">
                  Follow on Instagram for live needs lists.
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-emerald-950/75">
                  Event dates, volunteer shout-outs, and seasonal wish lists are shared first on
                  Instagram—meet us there to stay looped in.
                </p>
              </div>
              <Button asChild size="lg" className="rounded-2xl px-8">
                <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">
                  <InstagramBrandIcon className="size-5" />
                  @{siteConfig.instagramHandle}
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
