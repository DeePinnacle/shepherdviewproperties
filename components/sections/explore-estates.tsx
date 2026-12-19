"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { HomepageEstateCard } from "@/features/estates/types/homepage-estate";

interface ExploreEstatesProps {
  estates: HomepageEstateCard[];
}

function EstateSlide({
  estate,
  index,
  total,
}: Readonly<{
  estate: HomepageEstateCard;
  index: number;
  total: number;
}>) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div
      aria-label={`${index + 1} of ${total}`}
      className="min-w-0 shrink-0 basis-[88%] pl-4 sm:basis-[54%] lg:basis-[37%]"
      role="group"
      aria-roledescription="slide"
    >
      <Link
        aria-label={`View properties in ${estate.name}`}
        className="group relative block aspect-[4/3] overflow-hidden rounded-md bg-brand-navy text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
        href={`/properties?estate=${encodeURIComponent(estate.id)}`}
      >
        {!imageFailed ? (
          <Image
            alt=""
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            fill
            onError={() => setImageFailed(true)}
            sizes="(max-width: 639px) 88vw, (max-width: 1023px) 54vw, 37vw"
            src={estate.imageSrc}
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-brand-navy/90 text-center">
            <p className="border border-white/30 px-4 py-3 text-base font-medium text-white">
              Photo pending
            </p>
          </div>
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-brand-navy/95 via-brand-navy/45 to-brand-orange/35"
        />
        <span className="absolute left-4 top-4 border border-white/30 bg-brand-navy/65 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
          Illustrative image
        </span>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
          <div className="min-w-0">
            <p className="mb-2 font-heading text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
              {estate.name}
            </p>
            <p className="flex items-start gap-2 text-base leading-6 text-white/90">
              <MapPin
                aria-hidden="true"
                className="mt-1 shrink-0 text-brand-orange-logo"
                size={17}
              />
              <span>{estate.locationShown}</span>
            </p>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 border border-white/50 bg-white/10 px-3 text-white transition-colors duration-300 group-hover:border-brand-orange group-hover:bg-brand-orange group-focus-visible:border-brand-orange group-focus-visible:bg-brand-orange"
          >
            <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold opacity-0 transition-all duration-300 group-hover:max-w-32 group-hover:opacity-100 group-focus-visible:max-w-32 group-focus-visible:opacity-100">
              View properties
            </span>
            <ArrowUpRight aria-hidden="true" size={20} />
          </span>
        </div>
      </Link>
    </div>
  );
}

/** Allows visitors to browse every estate and open its filtered property results. */
export default function ExploreEstates({
  estates,
}: Readonly<ExploreEstatesProps>) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    loop: false,
  });
  const [selectedSnap, setSelectedSnap] = useState(0);
  const [snapCount, setSnapCount] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const updateCarouselState = () => {
      setSelectedSnap(emblaApi.selectedScrollSnap());
      setSnapCount(emblaApi.scrollSnapList().length);
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
    };

    updateCarouselState();
    emblaApi.on("select", updateCarouselState);
    emblaApi.on("reInit", updateCarouselState);

    return () => {
      emblaApi.off("select", updateCarouselState);
      emblaApi.off("reInit", updateCarouselState);
    };
  }, [emblaApi]);

  if (estates.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="explore-estates-title"
      className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
      id="explore-estates"
    >
      <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange sm:text-base">
              Find a place to begin
            </p>
            <h2
              className="font-heading text-5xl font-semibold leading-tight tracking-[-0.03em] text-brand-navy sm:text-6xl"
              id="explore-estates-title"
            >
              Explore our estates
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Browse estate locations and view the property information
              associated with each one.
            </p>
          </div>

          <div className="flex items-center gap-2 self-end">
            <button
              aria-label="Previous estates"
              className="grid h-11 w-11 place-items-center border border-brand-navy/20 text-brand-navy transition-colors hover:border-brand-navy hover:bg-brand-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange disabled:cursor-not-allowed disabled:opacity-40"
              disabled={!canScrollPrev}
              onClick={() => emblaApi?.scrollPrev()}
              type="button"
            >
              <ChevronLeft aria-hidden="true" size={20} />
            </button>
            <button
              aria-label="Next estates"
              className="grid h-11 w-11 place-items-center border border-brand-navy/20 text-brand-navy transition-colors hover:border-brand-navy hover:bg-brand-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange disabled:cursor-not-allowed disabled:opacity-40"
              disabled={!canScrollNext}
              onClick={() => emblaApi?.scrollNext()}
              type="button"
            >
              <ChevronRight aria-hidden="true" size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 overflow-hidden pl-1 sm:mt-10" ref={emblaRef}>
        <div className="-ml-4 flex touch-pan-y">
          {estates.map((estate, index) => (
            <EstateSlide
              estate={estate}
              index={index}
              key={estate.id}
              total={estates.length}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-6 flex w-full max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:px-12">
        <p aria-live="polite" className="text-sm tabular-nums text-muted-foreground">
          {String(selectedSnap + 1).padStart(2, "0")} /{" "}
          {String(snapCount).padStart(2, "0")} groups
        </p>
        <div aria-label="Carousel pages" className="flex items-center gap-2">
          {Array.from({ length: snapCount }, (_, index) => (
            <button
              aria-current={selectedSnap === index ? "true" : undefined}
              aria-label={`Go to estate group ${index + 1}`}
              className={`h-2 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange ${
                selectedSnap === index
                  ? "w-7 bg-brand-orange"
                  : "w-2 bg-brand-navy/25 hover:bg-brand-navy/50"
              }`}
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              type="button"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
