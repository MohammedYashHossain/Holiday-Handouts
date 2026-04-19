"use client";

import Image from "next/image";

import { InstagramBrandIcon, LinkedInBrandIcon } from "@/components/icons/brands";
import { Reveal } from "@/components/motion/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { teamMembers } from "@/data/team";
import type { TeamMember } from "@/data/team";
import { getTeamAvatarSrc } from "@/lib/images";
import { cn } from "@/lib/utils";

function MemberCard({ member }: { member: TeamMember }) {
  const src = getTeamAvatarSrc(member);

  return (
    <Card
      className={cn(
        "h-full overflow-hidden border-emerald-950/10 bg-white/85 shadow-sm shadow-emerald-950/5 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-950/10",
        member.featured && "ring-2 ring-emerald-600/25",
      )}
    >
      <div className="relative mx-6 mt-6 aspect-square overflow-hidden rounded-2xl bg-emerald-600/5">
        <Image
          src={src}
          alt={member.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={member.featured}
          unoptimized={src.startsWith("http")}
        />
      </div>
      <CardContent className="space-y-4 p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800/65">
            {member.group === "founder"
              ? "Founder"
              : member.group === "leadership"
                ? "Leadership"
                : member.group === "coordinator"
                  ? "Coordinator"
                  : "Volunteer"}
          </p>
          <h3 className="mt-2 font-heading text-xl font-semibold text-emerald-950">
            {member.name}
          </h3>
          <p className="mt-1 text-sm font-semibold text-emerald-800/85">
            {member.role}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-emerald-950/75">{member.bio}</p>
        <div className="flex gap-2">
          {member.linkedinUrl ? (
            <a
              className="inline-flex size-10 items-center justify-center rounded-xl border border-emerald-950/10 bg-white text-emerald-900 transition-colors hover:bg-emerald-600/10"
              href={member.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${member.name} on LinkedIn`}
            >
              <LinkedInBrandIcon className="size-4" />
            </a>
          ) : null}
          {member.instagramUrl ? (
            <a
              className="inline-flex size-10 items-center justify-center rounded-xl border border-emerald-950/10 bg-white text-emerald-900 transition-colors hover:bg-emerald-600/10"
              href={member.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${member.name} on Instagram`}
            >
              <InstagramBrandIcon className="size-4" />
            </a>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}

export function TeamGrid() {
  const founders = teamMembers.filter((m) => m.featured);
  const others = teamMembers.filter((m) => !m.featured);

  return (
    <div className="space-y-14">
      <section>
        <Reveal>
          <h2 className="font-heading text-2xl font-semibold text-emerald-950">
            Co-founders & founding team
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-emerald-950/75">
            The crew who turned “what if we gave back?” into logistics, storytelling, and care you can feel on the sidewalk.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {founders.map((member, index) => (
            <Reveal key={member.id} delay={index * 0.05}>
              <MemberCard member={member} />
            </Reveal>
          ))}
        </div>
      </section>

      <section>
        <Reveal>
          <h2 className="font-heading text-2xl font-semibold text-emerald-950">
            Coordinators & volunteers
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-emerald-950/75">
            Edit roles and bios in{" "}
            <code className="rounded-md bg-emerald-600/10 px-1.5 py-0.5 font-mono text-xs">
              data/team.ts
            </code>
            .
          </p>
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((member, index) => (
            <Reveal key={member.id} delay={Math.min(index * 0.04, 0.3)}>
              <MemberCard member={member} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
