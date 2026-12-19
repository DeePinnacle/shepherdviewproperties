"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type KeyboardEvent } from "react";
import useEmblaCarousel from "embla-carousel-react";
import EstateListingPhoto from "@/components/animation/estate-listing-photo";
import type {
  EstatePropertyListing,
  EstateWithListings,
} from "@/features/estates/types/homepage-estate";

interface EstatePropertiesProps {
  estates: EstateWithListings[];
}

const formatFlyerAmount = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

function EstateListingCard({
  listing,
}: Readonly<{ listing: EstatePropertyListing }>) {
  return (
    <motion.article
      className="group overflow-hidden rounded-md border border-brand-navy/10 bg-transparent shadow-[0_14px_24px_-10px_rgba(15,23,42,0.22)] backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_18px_32px_-10px_rgba(15,23,42,0.28)]"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
    >
      <EstateListingPhoto listing={listing} />
      <div className="p-4 sm:p-5">
        <h4 className="text-lg font-semibold leading-snug text-brand-navy sm:text-xl">
          {listing.title}
        </h4>
        <div className="mt-4 flex items-start justify-between gap-3 border-y border-brand-navy/10 py-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Area listed
            </p>
            <p className="mt-1 font-semibold tabular-nums text-foreground">
              {listing.areaShown.toLocaleString("en-NG")} {listing.areaUnit}
            </p>
          </div>
          <p className="max-w-28 text-right text-xs leading-relaxed text-muted-foreground">
            Area basis not specified
          </p>
        </div>
        <ul className="mt-3 space-y-2">
          {listing.priceOptions.map((option) => (
            <li
              className="flex items-baseline justify-between gap-3"
              key={option.label}
            >
              <span className="text-sm leading-snug text-muted-foreground">
                {option.label}
              </span>
              <span className="shrink-0 text-right text-sm font-bold tabular-nums text-brand-navy">
                {formatFlyerAmount.format(option.amount)}
              </span>
            </li>
          ))}
        </ul>
        <Link
          className="mt-5 inline-flex min-h-11 w-full items-center justify-between border-t border-brand-navy/10 pt-3 text-sm font-bold text-brand-navy transition-colors group-hover:text-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          href={`/properties/${listing.slug}`}
        >
          View details
          <ArrowUpRight
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            size={18}
          />
        </Link>
      </div>
    </motion.article>
  );
}

export default function EstateProperties({ estates }: Readonly<EstatePropertiesProps>) {
  const [selectedEstateId, setSelectedEstateId] = useState(estates[0]?.id ?? "");
  const [tabOrientation, setTabOrientation] = useState<
    "horizontal" | "vertical"
  >("horizontal");
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
    active: tabOrientation === "horizontal",
  });
  const shouldReduceMotion = useReducedMotion();
  const selectedEstate =
    estates.find((estate) => estate.id === selectedEstateId) ?? estates[0];

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const updateOrientation = () => {
      setTabOrientation(desktopQuery.matches ? "vertical" : "horizontal");
    };

    updateOrientation();
    desktopQuery.addEventListener("change", updateOrientation);
    return () => desktopQuery.removeEventListener("change", updateOrientation);
  }, []);

  useEffect(() => {
    if (!emblaApi || tabOrientation !== "horizontal") {
      return;
    }

    const selectedIndex = estates.findIndex(
      (estate) => estate.id === selectedEstate.id,
    );
    if (selectedIndex >= 0) {
      emblaApi.scrollTo(selectedIndex);
    }
  }, [emblaApi, estates, selectedEstate.id, tabOrientation]);

  if (!selectedEstate) {
    return null;
  }

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) {
    let nextIndex: number;

    switch (event.key) {
      case "ArrowRight":
        if (tabOrientation !== "horizontal") return;
        nextIndex = (currentIndex + 1) % estates.length;
        break;
      case "ArrowLeft":
        if (tabOrientation !== "horizontal") return;
        nextIndex = (currentIndex - 1 + estates.length) % estates.length;
        break;
      case "ArrowDown":
        if (tabOrientation !== "vertical") return;
        nextIndex = (currentIndex + 1) % estates.length;
        break;
      case "ArrowUp":
        if (tabOrientation !== "vertical") return;
        nextIndex = (currentIndex - 1 + estates.length) % estates.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = estates.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextEstate = estates[nextIndex];
    if (!nextEstate) {
      return;
    }

    setSelectedEstateId(nextEstate.id);
    event.currentTarget
      .closest('[role="tablist"]')
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIndex]
      ?.focus();
  }

  return (
    <section
      aria-labelledby="estate-showcase-title"
      className="relative isolate bg-gradient-to-br from-brand-ivory via-white to-slate-50 py-16 sm:py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-24 -top-32 h-80 w-80 rounded-full bg-sky-200/50 blur-3xl sm:h-[26rem] sm:w-[26rem]" />
        <div className="absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-brand-orange/10 blur-3xl sm:h-[32rem] sm:w-[32rem]" />
        <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl sm:h-[28rem] sm:w-[28rem]" />
      </div>

      <div className="relative mx-auto w-full px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-brand-orange sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-brand-orange-logo" />
            Find your place
          </p>
          <h2
            className="font-heading text-4xl font-semibold leading-[0.98] tracking-[-0.035em] text-brand-navy sm:text-5xl lg:text-6xl"
            id="estate-showcase-title"
          >
            Explore Our Properties
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Explore estates and property opportunities across Abuja.
          </p>
        </div>

        {/* <div
          className="mt-8 border-l-4 border-brand-orange bg-white/75 px-4 py-4 shadow-sm backdrop-blur-md sm:px-5"
          role="note"
        >
          <p className="text-sm font-semibold text-brand-navy">
            Listing details supplied by Shepherd View Properties
          </p>
          <p className="mt-1 text-sm leading-relaxed text-foreground/80">
            Descriptions and figures are presented as supplied. Where the area
            or price basis was not specified, that is noted on the listing.
          </p>
        </div> */}

        <MotionConfig reducedMotion="user">
          <div className="mt-6 grid items-start gap-5 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[17rem_minmax(0,1fr)]">
            <div
              aria-label="Choose an estate"
              aria-orientation={tabOrientation}
              className="-mx-4 overflow-hidden px-4 pb-2 touch-pan-y sm:-mx-6 sm:px-6 lg:sticky lg:top-6 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0"
              ref={emblaRef}
              role="tablist"
            >
              <div className="flex gap-2 lg:flex-col" role="presentation">
                {estates.map((estate, index) => {
                  const isSelected = estate.id === selectedEstate.id;

                  return (
                    <motion.button
                      aria-controls="estate-panel"
                      aria-selected={isSelected}
                      className={`relative flex min-h-14 shrink-0 items-center justify-between gap-3 overflow-hidden rounded-md border px-4 py-3 text-left text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange lg:w-full ${
                        isSelected
                          ? "border-brand-navy text-white shadow-lg shadow-brand-navy/15"
                          : "border-brand-navy/15 bg-white/85 text-brand-navy shadow-sm backdrop-blur-sm hover:border-brand-orange/40 hover:bg-white"
                      }`}
                      id={`estate-tab-${estate.id}`}
                      key={estate.id}
                      onClick={() => setSelectedEstateId(estate.id)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                      role="tab"
                      tabIndex={isSelected ? 0 : -1}
                      type="button"
                      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                    >
                      {isSelected && (
                        <motion.span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-md bg-gradient-to-r from-brand-navy via-blue-900 to-brand-navy"
                          layoutId="estate-tab-background"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 32,
                          }}
                        />
                      )}
                      <span className="relative z-10">{estate.name}</span>
                      {isSelected && (
                        <motion.span
                          animate={{ opacity: 1, scale: 1 }}
                          className="relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/15 text-white"
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1, scale: 1 }
                              : { opacity: 0, scale: 0.6 }
                          }
                        >
                          <Check aria-hidden="true" size={14} strokeWidth={2.5} />
                        </motion.span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="min-w-0 lg:mt-0">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  aria-labelledby={`estate-tab-${selectedEstate.id}`}
                  className="rounded-md border border-brand-navy/10 bg-[#fafafa] p-2 shadow-lg shadow-brand-navy/5 backdrop-blur-md sm:p-6 lg:p-8"
                  exit={{
                    opacity: shouldReduceMotion ? 1 : 0,
                    y: shouldReduceMotion ? 0 : 6,
                  }}
                  id="estate-panel"
                  initial={{
                    opacity: shouldReduceMotion ? 1 : 0,
                    y: shouldReduceMotion ? 0 : 8,
                  }}
                  key={selectedEstate.id}
                  role="tabpanel"
                  tabIndex={0}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mb-6 flex flex-col gap-3 border-b border-brand-navy/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-orange">
                        Estate
                      </p>
                      <h3 className="mt-1 font-heading text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                        {selectedEstate.name}
                      </h3>
                      <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                        <MapPin
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-brand-orange"
                          size={16}
                        />
                        <span>
                          Location: {selectedEstate.locationShown}
                        </span>
                      </p>
                    </div>
                    {/* <p className="text-sm text-muted-foreground sm:pb-1">
                      {selectedEstate.listings.length} listings
                    </p> */}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {selectedEstate.listings.map((listing, index) => (
                      <motion.div
                        animate={{ opacity: 1, y: 0 }}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 14 }
                        }
                        key={listing.id}
                        transition={{
                          duration: 0.42,
                          delay: shouldReduceMotion ? 0 : index * 0.055,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <EstateListingCard listing={listing} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </MotionConfig>
      </div>
    </section>
  );
}
