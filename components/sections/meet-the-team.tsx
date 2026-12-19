import { Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { TeamMember } from "@/features/team/types/team-member";

interface MeetTheTeamProps {
  members: TeamMember[];
}

/** Shows featured team profiles or a development-only empty state. */
export default function MeetTheTeam({
  members,
}: Readonly<MeetTheTeamProps>) {
  const isDevelopment = process.env.NODE_ENV !== "production";

  if (members.length === 0 && !isDevelopment) {
    return null;
  }

  return (
    <section
      aria-labelledby="meet-the-team-title"
      className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-orange sm:text-sm">
            The people
          </p>
          <h2
            className="font-heading text-4xl font-semibold leading-tight tracking-[-0.03em] text-brand-navy sm:text-5xl"
            id="meet-the-team-title"
          >
            Meet the team
          </h2>
        </div>

        {members.length > 0 ? (
          <div className="mt-9 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((member) => (
              <article className="group" key={member.id}>
                <figure className="relative aspect-[4/5] overflow-hidden bg-brand-ivory">
                  <Image
                    alt={member.photo.alt}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    fill
                    sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw"
                    src={member.photo.src}
                  />
                  {member.isDemo && isDevelopment && (
                    <figcaption className="absolute bottom-3 left-3 bg-brand-navy/90 px-3 py-2 text-xs font-semibold text-white">
                      Illustrative profile
                    </figcaption>
                  )}
                </figure>
                <div className="border-b border-brand-navy/15 py-4">
                  <h3 className="font-heading text-2xl font-semibold text-brand-navy">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {member.position}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-9 flex flex-col gap-6 border-y border-brand-navy/15 bg-brand-ivory px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-9">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center border border-brand-navy/10 bg-white text-brand-navy">
                <Users aria-hidden="true" size={22} strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="font-heading text-2xl font-semibold text-brand-navy">
                  Team profiles coming soon
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Get in touch with Shepherd View Properties in the meantime.
                </p>
              </div>
            </div>
            <Link
              className="inline-flex min-h-11 shrink-0 items-center text-sm font-bold text-brand-navy underline decoration-brand-orange underline-offset-4 transition-colors hover:text-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
              href="/contact"
            >
              Contact our team
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
