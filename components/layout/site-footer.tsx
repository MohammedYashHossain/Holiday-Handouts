import { Mail, MapPin } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { InstagramBrandIcon } from "@/components/icons/brands";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-emerald-950/10 bg-gradient-to-b from-emerald-50/40 to-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-emerald-950/75">
            {siteConfig.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-950/10 bg-white px-4 py-2 text-sm font-semibold text-emerald-950 shadow-sm transition-colors hover:bg-emerald-600/10"
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              <InstagramBrandIcon className="size-4" />
              @{siteConfig.instagramHandle}
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-950/10 bg-white px-4 py-2 text-sm font-semibold text-emerald-950 shadow-sm transition-colors hover:bg-emerald-600/10"
              href={`mailto:${siteConfig.email}`}
            >
              <Mail className="size-4" aria-hidden />
              Email us
            </a>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
          <div>
            <p className="font-heading text-sm font-semibold text-emerald-950">
              Explore
            </p>
            <ul className="mt-4 space-y-2 text-sm text-emerald-950/75">
              {mainNav.slice(0, 5).map((item) => (
                <li key={item.href}>
                  <Link
                    className="transition-colors hover:text-emerald-950"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading text-sm font-semibold text-emerald-950">
              Take action
            </p>
            <ul className="mt-4 space-y-2 text-sm text-emerald-950/75">
              <li>
                <Link className="transition-colors hover:text-emerald-950" href="/donate">
                  Donate
                </Link>
              </li>
              <li>
                <Link
                  className="transition-colors hover:text-emerald-950"
                  href="/get-involved"
                >
                  Volunteer & partner
                </Link>
              </li>
              <li>
                <a
                  className="transition-colors hover:text-emerald-950"
                  href={siteConfig.volunteerFormUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Volunteer form
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-heading text-sm font-semibold text-emerald-950">
              Where we serve
            </p>
            <p className="mt-4 inline-flex items-start gap-2 text-sm leading-relaxed text-emerald-950/75">
              <MapPin className="mt-0.5 size-4 shrink-0 text-emerald-700" />
              Student-founded with Rutgers roots—building neighbor-to-neighbor
              relief across New Jersey.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-emerald-950/10 py-6 text-center text-xs text-emerald-950/55">
        © {new Date().getFullYear()} Holiday Handouts. All rights reserved.
      </div>
    </footer>
  );
}
