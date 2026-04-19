"use client";

import { ExternalLink, Quote } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { communityVoices } from "@/data/community-voices";

function isEmbedReady(id: string) {
  return Boolean(id && !id.includes("REPLACE"));
}

export function CommunityVoices() {
  const reelId = communityVoices.reelEmbedPath;
  const ready = isEmbedReady(reelId);

  return (
    <section
      id="community-voices"
      className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6"
    >
      <Reveal>
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
            {communityVoices.eyebrow}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl">
            {communityVoices.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-emerald-950/75">
            {communityVoices.subtitle}
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        <Reveal className="lg:col-span-7" delay={0.06}>
          <div className="overflow-hidden rounded-[2rem] border border-emerald-950/10 bg-white shadow-lg shadow-emerald-950/10">
            <div className="aspect-video w-full bg-gradient-to-br from-emerald-700/10 via-white to-amber-300/10">
              {ready ? (
                <iframe
                  title="Holiday Handouts Instagram reel embed"
                  src={`https://www.instagram.com/reel/${reelId}/embed`}
                  className="h-full w-full"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full flex-col justify-center gap-4 px-8 py-10">
                  <p className="font-heading text-xl font-semibold text-emerald-950">
                    Embed your Instagram reel here
                  </p>
                  <p className="text-sm leading-relaxed text-emerald-950/75">
                    Paste your reel ID into{" "}
                    <code className="rounded-md bg-emerald-600/10 px-1.5 py-0.5 font-mono text-xs">
                      NEXT_PUBLIC_INSTAGRAM_REEL_PATH
                    </code>{" "}
                    or update{" "}
                    <code className="rounded-md bg-emerald-600/10 px-1.5 py-0.5 font-mono text-xs">
                      data/community-voices.ts
                    </code>
                    .
                  </p>
                  <Button asChild variant="secondary" className="w-fit rounded-2xl">
                    <a href={communityVoices.reelPermalink} target="_blank" rel="noreferrer">
                      Open reels on Instagram
                      <ExternalLink className="size-4" aria-hidden />
                    </a>
                  </Button>
                </div>
              )}
            </div>
            <div className="border-t border-emerald-950/10 px-6 py-5">
              <p className="text-sm leading-relaxed text-emerald-950/78">
                {communityVoices.listeningMessage}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4 lg:col-span-5">
          {communityVoices.quotes.map((q, index) => (
            <Reveal key={q.id} delay={0.08 + index * 0.05}>
              <Card className="border-emerald-950/10 bg-white/85 shadow-sm shadow-emerald-950/5 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-emerald-950/10">
                <CardHeader className="pb-3">
                  <Quote className="size-6 text-emerald-600/70" aria-hidden />
                  <CardTitle className="text-base font-semibold leading-snug">
                    “{q.quote}”
                  </CardTitle>
                  <CardDescription>{q.attribution}</CardDescription>
                </CardHeader>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
