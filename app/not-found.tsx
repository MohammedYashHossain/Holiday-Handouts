import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col justify-center px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800/70">
        404
      </p>
      <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-emerald-950">
        This page drifted off-route.
      </h1>
      <p className="mt-4 text-base leading-relaxed text-emerald-950/75">
        Let’s get you back to the work—home, mission, or a quick way to get involved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild className="rounded-2xl px-8">
          <Link href="/">Return home</Link>
        </Button>
        <Button asChild variant="secondary" className="rounded-2xl px-8">
          <Link href="/get-involved">Get involved</Link>
        </Button>
      </div>
    </div>
  );
}
