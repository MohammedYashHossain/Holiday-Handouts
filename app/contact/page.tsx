import type { Metadata } from "next";

import { Mail } from "lucide-react";

import { ContactForm } from "@/components/forms/contact-form";
import { InstagramBrandIcon } from "@/components/icons/brands";
import { Reveal } from "@/components/motion/reveal";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { contactFaqs } from "@/data/faqs";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Holiday Handouts for volunteering, partnerships, sponsorships, and general questions—student-founded nonprofit serving New Jersey.",
};

export default function ContactPage() {
  return (
    <div className="border-b border-emerald-950/10 bg-white">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
            Contact
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-emerald-950 sm:text-5xl">
            Say hello—we read every note.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-emerald-950/78">
            Whether you represent a classroom, pantry, faith community, small business—or you’re
            a neighbor with an idea—we’ll route your message to the right teammate. If you’re in a
            hurry, Instagram DMs and email work too.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7" delay={0.06}>
            <div className="rounded-[2rem] border border-emerald-950/10 bg-white/85 p-8 shadow-lg shadow-emerald-950/10 backdrop-blur-sm">
              <h2 className="font-heading text-2xl font-semibold text-emerald-950">
                Send a message
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-emerald-950/75">
                This form prepares an email draft locally—nothing is stored on the server. For
                sensitive sponsorship details, email us directly.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:col-span-5">
            <Reveal delay={0.08}>
              <Card className="border-emerald-950/10 bg-emerald-600/[0.06] shadow-sm shadow-emerald-950/5 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Direct lines</CardTitle>
                  <CardDescription>Quick paths—no forms required.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm leading-relaxed text-emerald-950/78">
                  <a
                    className="flex items-center gap-3 rounded-2xl border border-emerald-950/10 bg-white px-4 py-3 font-semibold text-emerald-950 shadow-sm transition-colors hover:bg-emerald-600/10"
                    href={`mailto:${siteConfig.email}`}
                  >
                    <Mail className="size-5 text-emerald-700" aria-hidden />
                    {siteConfig.email}
                  </a>
                  <a
                    className="flex items-center gap-3 rounded-2xl border border-emerald-950/10 bg-white px-4 py-3 font-semibold text-emerald-950 shadow-sm transition-colors hover:bg-emerald-600/10"
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <InstagramBrandIcon className="size-5 text-emerald-700" />
                    @{siteConfig.instagramHandle}
                  </a>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.1}>
              <Card className="border-emerald-950/10 bg-white/85 shadow-sm shadow-emerald-950/5 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Rutgers & New Jersey ties</CardTitle>
                  <CardDescription>
                    Student leadership with statewide neighbors in mind.
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-emerald-950/75">
                  Holiday Handouts began with Rutgers students turning conversation into coordinated
                  relief—today we collaborate across counties while keeping dignity, transparency,
                  and listening at the center.
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 space-y-6">
          <Reveal delay={0.12}>
            <h2 className="font-heading text-2xl font-semibold text-emerald-950">
              Quick FAQs
            </h2>
          </Reveal>
          <div className="grid gap-4 lg:grid-cols-2">
            {contactFaqs.map((faq, index) => (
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
