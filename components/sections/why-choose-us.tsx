"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";
import { whyChooseUsContent } from "@/lib/content/home";

const subscribeToNothing = () => () => {};
const getClientMountedSnapshot = () => true;
const getServerMountedSnapshot = () => false;

/** Reveals the homepage journey and image on scroll while respecting reduced motion. */
export default function WhyChooseUs() {
  const shouldReduceMotion = useReducedMotion();
  const hasHydrated = useSyncExternalStore(
    subscribeToNothing,
    getClientMountedSnapshot,
    getServerMountedSnapshot,
  );
  const shouldAnimate = hasHydrated && shouldReduceMotion === false;

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="why-choose-us-title"
        className="bg-brand-ivory px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-10"
        id="why-choose-us"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:min-h-[calc(100svh-5.5rem)] lg:grid-cols-[minmax(18rem,0.72fr)_minmax(0,1.28fr)] lg:gap-16 xl:gap-20">
          <div className="flex flex-col">
            <motion.header
              className="max-w-[29rem]"
              initial={shouldAnimate ? { opacity: 0, y: 18 } : false}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.25 }}
              whileInView={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
            >
              <p className="flex items-center gap-3 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brand-navy sm:text-xs">
                <span
                  aria-hidden="true"
                  className="h-px w-7 bg-brand-orange"
                />
                {whyChooseUsContent.eyebrow}
              </p>
              <h2
                className="mt-14 max-w-[9ch] font-heading text-5xl font-semibold leading-[0.94] tracking-[-0.045em] text-brand-navy sm:text-6xl lg:mt-16 lg:text-[4.75rem] xl:text-[5.25rem]"
                id="why-choose-us-title"
              >
                {whyChooseUsContent.heading}
              </h2>
              <span
                aria-hidden="true"
                className="mt-4 block h-0.5 w-20 rotate-[-2deg] bg-brand-orange"
              />
              <p className="mt-6 max-w-sm text-base leading-7 text-foreground/80 sm:text-lg sm:leading-8">
                {whyChooseUsContent.introduction}
              </p>
              <Link
                className="group mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-orange transition-colors hover:text-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
                href="/properties"
              >
                {whyChooseUsContent.cta}
                <ArrowUpRight
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                  size={17}
                />
              </Link>
            </motion.header>

            <div className="mt-12 max-w-[29rem] sm:mt-14">
              <p className="mb-1 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                {whyChooseUsContent.journeyLabel}
              </p>
              <ol aria-label="Why explore with Shepherd View" className="m-0 p-0">
                {whyChooseUsContent.points.map((point, index) => (
                  <motion.li
                    className="grid grid-cols-[2rem_minmax(0,1fr)_0.5rem] items-center gap-3 border-t border-brand-navy/15 py-3 last:border-b"
                    initial={
                      shouldAnimate ? { opacity: 0, x: -12 } : false
                    }
                    key={point.number}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    viewport={{ once: true, amount: 0.8 }}
                    whileInView={
                      shouldAnimate ? { opacity: 1, x: 0 } : undefined
                    }
                  >
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {point.number}
                    </span>
                    <span className="text-sm font-medium text-brand-navy sm:text-[0.95rem]">
                      {point.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={
                        index === 0
                          ? "h-2 w-2 rounded-full bg-brand-orange"
                          : "h-1 w-1 rounded-full bg-brand-navy/15"
                      }
                    />
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>

          <motion.figure
            className="group relative isolate aspect-[4/3] overflow-hidden bg-brand-navy/10 shadow-2xl shadow-brand-navy/15 sm:aspect-[5/4] lg:aspect-[6/5]"
            initial={shouldAnimate ? { opacity: 0, y: 22 } : false}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={
              shouldReduceMotion
                ? undefined
                : { y: -3, transition: { duration: 0.3, ease: "easeOut" } }
            }
            whileInView={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
          >
            <Image
              alt={whyChooseUsContent.image.alt}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              fill
              sizes="(max-width: 1023px) 100vw, 65vw"
              src={whyChooseUsContent.image.src}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-navy/25 via-transparent to-brand-navy/10"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-3 -top-5 select-none font-heading text-[clamp(8rem,21vw,21rem)] font-semibold leading-[0.72] tracking-[-0.12em] text-white/25"
            >
              VIEW
            </span>
            <span className="absolute left-5 top-5 border border-white/50 bg-brand-navy/85 px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white">
              {whyChooseUsContent.image.caption}
            </span>
            <figcaption className="absolute bottom-5 right-5 max-w-[18rem] bg-brand-ivory px-5 py-4 text-brand-navy shadow-xl sm:px-6 sm:py-5">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-brand-orange">
                {whyChooseUsContent.image.label}
              </p>
              <p className="mt-1 text-sm font-medium">
                {whyChooseUsContent.image.subLabel}
              </p>
            </figcaption>
          </motion.figure>
        </div>
      </section>
    </MotionConfig>
  );
}
