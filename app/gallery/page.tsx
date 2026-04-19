import type { Metadata } from "next";

import { GalleryClient } from "@/components/gallery/gallery-client";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Moments from Holiday Handouts distributions, collaborations, and community care across New Jersey.",
};

export default function GalleryPage() {
  return (
    <div className="border-b border-emerald-950/10 bg-white">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
            Gallery
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-emerald-950 sm:text-5xl">
            Proof of care—quietly documented, loudly felt.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-emerald-950/78">
            These images are placeholders sourced from curated stock scenes—swap them for your
            real events to showcase volunteers, partner tables, and neighborhood pride.
          </p>
        </Reveal>

        <div className="mt-14">
          <GalleryClient />
        </div>
      </section>
    </div>
  );
}
