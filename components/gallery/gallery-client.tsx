"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { galleryImages } from "@/data/gallery";
import { cn } from "@/lib/utils";

const colClass: Record<(typeof galleryImages)[number]["aspect"], string> = {
  landscape: "sm:col-span-2",
  portrait: "",
  square: "",
};

export function GalleryClient() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const active = useMemo(
    () => galleryImages.find((img) => img.id === activeId) ?? null,
    [activeId],
  );

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {galleryImages.map((img, index) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-12% 0px" }}
            transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.35) }}
            className={cn("mb-4 break-inside-avoid", colClass[img.aspect])}
          >
            <button
              type="button"
              onClick={() => {
                setActiveId(img.id);
                setOpen(true);
              }}
              className="group relative block w-full overflow-hidden rounded-[1.75rem] border border-emerald-950/10 bg-emerald-950/[0.03] text-left shadow-sm shadow-emerald-950/10 outline-none ring-emerald-500/0 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-950/15 focus-visible:ring-2 focus-visible:ring-emerald-500/40"
            >
              <div
                className={cn(
                  "relative w-full overflow-hidden",
                  img.aspect === "portrait" && "aspect-[3/4]",
                  img.aspect === "square" && "aspect-square",
                  img.aspect === "landscape" && "aspect-[16/10]",
                )}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald-950/55 via-emerald-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="text-sm font-semibold text-white drop-shadow">
                    {img.caption ?? img.alt}
                  </p>
                </div>
              </div>
            </button>
          </motion.div>
        ))}
      </div>

      <Dialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setActiveId(null);
        }}
      >
        <DialogContent className="max-w-5xl border-emerald-950/10 p-0">
          <DialogTitle className="sr-only">
            {active ? active.caption ?? active.alt : "Gallery image"}
          </DialogTitle>
          {active ? (
            <>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-emerald-950/5">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  priority
                />
              </div>
              <div className="px-4 pb-4 pt-5 sm:px-6">
                <p className="text-base font-semibold text-emerald-950">
                  {active.caption ?? active.alt}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-emerald-950/70">
                  Swap this placeholder for your event photo in{" "}
                  <code className="rounded-md bg-emerald-600/10 px-1.5 py-0.5 font-mono text-xs">
                    data/gallery.ts
                  </code>
                  .
                </p>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
