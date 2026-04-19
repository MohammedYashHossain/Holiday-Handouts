import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { donateFaqs } from "@/data/faqs";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Holiday Handouts with a secure online gift—fueling meals, essentials, toys, and neighborhood distributions across New Jersey.",
};

export default function DonatePage() {
  return (
    <div className="border-b border-emerald-950/10 bg-gradient-to-b from-white to-emerald-50/35">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
            Donate
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-emerald-950 sm:text-5xl">
            Give relief that arrives the same week—not someday.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-emerald-950/78">
            Holiday Handouts is volunteer-led, which means your generosity purchases supplies,
            transportation, printing, hospitality materials, and quality checks—without being
            eaten by overhead.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7" delay={0.06}>
            <div className="rounded-[2rem] border border-emerald-950/10 bg-white/85 p-8 shadow-lg shadow-emerald-950/10 backdrop-blur-sm">
              <h2 className="font-heading text-2xl font-semibold text-emerald-950">
                Ready to give?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-emerald-950/75">
                You’ll complete your gift through our campaign page—update the destination URL in{" "}
                <code className="rounded-md bg-emerald-600/10 px-1.5 py-0.5 font-mono text-xs">
                  data/site.ts
                </code>{" "}
                or set{" "}
                <code className="rounded-md bg-emerald-600/10 px-1.5 py-0.5 font-mono text-xs">
                  NEXT_PUBLIC_DONATION_URL
                </code>{" "}
                in production.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-2xl px-8">
                  <a href={siteConfig.donationUrl} target="_blank" rel="noreferrer">
                    Donate online
                  </a>
                </Button>
                <Button asChild variant="secondary" size="lg" className="rounded-2xl px-8">
                  <Link href="/contact">Request an in-kind gift plan</Link>
                </Button>
              </div>

              <Separator className="my-10" />

              <h3 className="font-heading text-xl font-semibold text-emerald-950">
                What your gift supports
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-emerald-950/78">
                <li>
                  <span className="font-semibold text-emerald-950">Food & hydration:</span>{" "}
                  staples for families navigating impossible tradeoffs.
                </li>
                <li>
                  <span className="font-semibold text-emerald-950">Essentials kits:</span>{" "}
                  hygiene and warmth items packaged with dignity.
                </li>
                <li>
                  <span className="font-semibold text-emerald-950">Kids’ gifts:</span> books,
                  toys, and surprises collected through drives.
                </li>
                <li>
                  <span className="font-semibold text-emerald-950">Community moments:</span>{" "}
                  tents, signage, permits support, and transportation that keep events safe.
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <Card className="border-emerald-950/10 bg-emerald-600/[0.06] shadow-sm shadow-emerald-950/5 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Trust & transparency</CardTitle>
                <CardDescription>
                  We grow by earning confidence—questions are welcome.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5 text-sm leading-relaxed text-emerald-950/78">
                <p>
                  Prefer email? Reach us anytime at{" "}
                  <a
                    className="font-semibold text-emerald-900 underline-offset-4 hover:underline"
                    href={`mailto:${siteConfig.email}`}
                  >
                    {siteConfig.email}
                  </a>
                  .
                </p>
                <p>
                  Want to volunteer while you donate time instead of funds? Start with{" "}
                  <a
                    className="font-semibold text-emerald-900 underline-offset-4 hover:underline"
                    href={siteConfig.volunteerFormUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    the volunteer form
                  </a>
                  .
                </p>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <div className="mt-16 space-y-6">
          <Reveal delay={0.12}>
            <h2 className="font-heading text-2xl font-semibold text-emerald-950">
              Donation FAQs
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-emerald-950/75">
              Edit answers in{" "}
              <code className="rounded-md bg-emerald-600/10 px-1.5 py-0.5 font-mono text-xs">
                data/faqs.ts
              </code>
              .
            </p>
          </Reveal>

          <div className="grid gap-4 lg:grid-cols-2">
            {donateFaqs.map((faq, index) => (
              <Reveal key={faq.question} delay={0.02 * index}>
                <Card className="h-full border-emerald-950/10 bg-white/85 shadow-sm shadow-emerald-950/5 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-emerald-950/75">
                    {faq.answer}
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
