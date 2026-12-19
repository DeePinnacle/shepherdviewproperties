"use client";

import { ArrowUpRight, MessageCircle, Search } from "lucide-react";
import Link from "next/link";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";
import { homepageCtaContent } from "@/lib/content/home";
import { site } from "@/lib/config/site";

const subscribeToNothing = () => () => {};
const getClientMountedSnapshot = () => true;
const getServerMountedSnapshot = () => false;

/** Provides clear paths from the homepage to properties, estates, and inspection inquiries. */
export default function HomepageCta() {
  const shouldReduceMotion = useReducedMotion();
  const hasHydrated = useSyncExternalStore(
    subscribeToNothing,
    getClientMountedSnapshot,
    getServerMountedSnapshot,
  );
  const shouldAnimate = hasHydrated && shouldReduceMotion === false;
  const whatsappNumber = site.contact.whatsapp.value.replace(/\D/g, "");
  const inspectionMessage =
    "Hello Shepherd View Properties, I would like to discuss arranging a physical property inspection. Please share the next steps.";
  const inspectionUrl =
    !site.contact.whatsapp.isPlaceholder && whatsappNumber.length > 0
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(inspectionMessage)}`
      : undefined;

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="homepage-cta-title"
        className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
      >
        <motion.div
          className="relative isolate mx-auto w-full max-w-7xl overflow-hidden bg-brand-navy px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14 lg:py-14"
          initial={shouldAnimate ? { opacity: 0, y: 22 } : false}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          whileInView={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[26rem] w-[26rem] rounded-full border border-white/10 sm:-right-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 -z-10 h-[19rem] w-[19rem] rounded-full border border-brand-orange/30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 left-[38%] -z-10 h-64 w-64 rounded-full bg-brand-orange/20 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)] lg:items-center lg:gap-16">
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-orange-logo sm:text-sm">
                <span aria-hidden="true" className="h-px w-8 bg-brand-orange" />
                {homepageCtaContent.eyebrow}
              </p>
              <h2
                className="mt-5 font-heading text-4xl font-semibold leading-[1.04] tracking-[-0.035em] sm:text-5xl lg:text-6xl"
                id="homepage-cta-title"
              >
                {homepageCtaContent.heading}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                {homepageCtaContent.description}
              </p>
              <p className="mt-5 inline-flex items-center gap-2 border-l-2 border-brand-orange px-3 py-1 text-xs leading-5 text-white/65 sm:text-sm">
                {homepageCtaContent.note}
              </p>
            </div>

            <div className="grid gap-3">
              <motion.div
                transition={{ duration: 0.2, ease: "easeOut" }}
                whileHover={
                  shouldReduceMotion ? undefined : { x: 4 }
                }
              >
                <Link
                  className="group flex min-h-14 items-center justify-between gap-4 bg-brand-orange px-5 py-4 text-sm font-bold text-white shadow-lg shadow-black/15 transition-colors hover:bg-white hover:text-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange-logo sm:text-base"
                  href="/properties"
                >
                  <span className="flex items-center gap-3">
                    <Search aria-hidden="true" size={19} />
                    {homepageCtaContent.propertyAction}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    size={19}
                  />
                </Link>
              </motion.div>

              <motion.div
                transition={{ duration: 0.2, ease: "easeOut" }}
                whileHover={
                  shouldReduceMotion ? undefined : { x: 4 }
                }
              >
                <Link
                  className="group flex min-h-14 items-center justify-between gap-4 border border-white/25 bg-white/[0.04] px-5 py-4 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange-logo sm:text-base"
                  href="/#explore-estates"
                >
                  <span>{homepageCtaContent.estateAction}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-brand-orange-logo transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    size={19}
                  />
                </Link>
              </motion.div>

              {inspectionUrl ? (
                <motion.a
                  className="group inline-flex min-h-14 items-center justify-between gap-4 border border-white/25 px-5 py-4 text-sm font-semibold text-white/85 transition-colors hover:border-brand-orange-logo/70 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange-logo sm:text-base"
                  href={inspectionUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  whileHover={
                    shouldReduceMotion ? undefined : { x: 4 }
                  }
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle
                      aria-hidden="true"
                      className="text-brand-orange-logo"
                      size={19}
                    />
                    {homepageCtaContent.inspectionAction}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    size={19}
                  />
                </motion.a>
              ) : (
                <p className="border border-white/20 px-5 py-4 text-sm text-white/70">
                  WhatsApp contact details are not yet configured.
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
