import { Leaf } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  withWordmark?: boolean;
};

export function Logo({ className, withWordmark = true }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:ring-offset-2",
        className,
      )}
    >
      <span className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-700 text-white shadow-md shadow-emerald-900/15 ring-1 ring-white/30 transition-transform duration-300 group-hover:-translate-y-0.5">
        <Leaf className="size-5" aria-hidden />
      </span>
      {withWordmark ? (
        <span className="flex flex-col leading-tight">
          <span className="font-heading text-lg font-semibold tracking-tight text-emerald-950">
            Holiday Handouts
          </span>
          <span className="text-xs font-medium text-emerald-800/70">
            Kindness · Connection · New Jersey
          </span>
        </span>
      ) : null}
    </Link>
  );
}
