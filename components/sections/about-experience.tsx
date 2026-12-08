"use client";

import Image from "next/image";
import Link from "next/link";
import { Building2, Users } from "lucide-react";
import { useRef } from "react";
import CountUp from "@/components/animation/count-up";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import { aboutContent } from "@/lib/content/about";

const pendingSections = ["Our story", "Our mission", "Our vision", "Our values"];

export default function AboutExperience({
  headingLevel = "h1",
}: Readonly<{ headingLevel?: "h1" | "h2" }>) {
  const sectionRef = useRef<HTMLElement>(null);
  const Heading = headingLevel;

  useGSAP(
    () => {
      const matchMedia = gsap.matchMedia();

      matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-about-copy]",
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          "[data-about-visual]",
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
            },
          },
        );
      });

      return () => matchMedia.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-brand-navy px-5 py-16 text-white sm:px-8 sm:py-20 lg:min-h-[calc(100svh-5.5rem)] lg:px-12 lg:py-24"
      ref={sectionRef}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full border border-white/10"
      />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="max-w-2xl">
          <p
            className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-brand-orange-logo sm:text-sm"
            data-about-copy
          >
            {aboutContent.eyebrow}
          </p>
          <Heading
            className="font-heading text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl"
            data-about-copy
            id="about-title"
          >
            {aboutContent.heading}
          </Heading>
          <p
            className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8"
            data-about-copy
          >
            {aboutContent.introduction}
          </p>
          <Link
            className="mt-8 inline-flex min-h-12 items-center justify-center border border-white/50 px-5 py-3 text-sm font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
            data-about-copy
            href="/#estate-showcase-title"
          >
            Explore properties
          </Link>

          {process.env.NODE_ENV !== "production" && (
            <div className="mt-12 grid gap-3 border-t border-white/20 pt-6 sm:grid-cols-2">
              {pendingSections.map((title) => (
                <div
                  className="border border-white/15 bg-white/[0.04] px-4 py-4"
                  data-about-copy
                  key={title}
                >
                  <h3 className="text-sm font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm text-white/60">
                    Content to be supplied
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="relative mx-auto w-full max-w-2xl pb-12 pl-4 sm:pb-16 sm:pl-8">
          <figure
            className="relative aspect-[4/5] overflow-hidden border border-white/15 bg-white/10"
            data-about-visual
          >
            <Image
              alt={aboutContent.architectureImage.alt}
              className="object-cover"
              fill
              sizes="(max-width: 1023px) 90vw, 48vw"
              src={aboutContent.architectureImage.src}
            />
            <figcaption className="absolute bottom-4 left-4 bg-brand-navy/90 px-3 py-2 text-xs font-semibold tracking-wide text-white">
              {aboutContent.architectureImage.label}
            </figcaption>
          </figure>

          <div
            className="absolute -bottom-1 right-0 grid min-h-44 w-[min(72%,18rem)] place-content-center border border-brand-navy/20 bg-brand-ivory p-5 text-center text-brand-navy shadow-2xl shadow-black/25 sm:min-h-52 sm:p-7"
            data-about-visual
          >
            <Users
              aria-hidden="true"
              className="mx-auto mb-3 text-brand-orange"
              size={30}
              strokeWidth={1.5}
            />
            <p className="text-sm font-semibold">People photography</p>
            <p className="mt-1 text-xs text-brand-navy/70">
              Photo to be supplied
            </p>
          </div>

          <div
            aria-hidden="true"
            className="absolute -right-2 -top-5 -z-10 hidden h-28 w-28 border border-brand-orange/60 sm:block"
            data-about-visual
          >
            <Building2 className="m-4 text-brand-orange/80" size={28} />
          </div>
        </div>
      </div>

      {aboutContent.statistics.some((statistic) => statistic.verified) ? (
        <div
          aria-label="Company statistics"
          className="relative mx-auto mt-16 grid w-full max-w-7xl grid-cols-2 border-t border-white/20 pt-6 sm:grid-cols-4 lg:mt-20"
        >
          {aboutContent.statistics
            .filter((statistic) => statistic.verified)
            .map((statistic) => (
              <div
                className="border-r border-white/15 px-3 py-4 text-center last:border-r-0 sm:px-5"
                key={statistic.id}
              >
                <p className="font-heading text-3xl font-semibold text-white/70 sm:text-4xl">
                  <CountUp
                    suffix={statistic.suffix}
                    value={statistic.value}
                  />
                </p>
                <p className="mt-2 text-xs font-medium text-white/70 sm:text-sm">
                  {statistic.label}
                </p>
              </div>
            ))}
        </div>
      ) : (
        process.env.NODE_ENV !== "production" && (
          <div
            aria-label="Verified company statistics pending"
            className="relative mx-auto mt-16 grid w-full max-w-7xl grid-cols-2 border-t border-white/20 pt-6 sm:grid-cols-4 lg:mt-20"
          >
            {["Experience", "Closed sales", "Clients", "Satisfaction"].map(
              (label) => (
                <div
                  className="border-r border-white/15 px-3 py-4 text-center last:border-r-0 sm:px-5"
                  key={label}
                >
                  <p className="font-heading text-3xl font-semibold text-white/70 sm:text-4xl">
                    —
                  </p>
                  <p className="mt-2 text-xs font-medium text-white/70 sm:text-sm">
                    {label}
                  </p>
                  <p className="mt-1 text-[0.65rem] uppercase tracking-wider text-brand-orange-logo">
                    To be confirmed
                  </p>
                </div>
              ),
            )}
          </div>
        )
      )}
    </section>
  );
}
