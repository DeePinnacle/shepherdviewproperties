"use client";

import { ArrowUpRight, Building2, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { EstateWithListings } from "@/features/estates/types/homepage-estate";

interface EstateChoiceCardProps {
  estate: EstateWithListings;
  index: number;
}

export default function EstateChoiceCard({
  estate,
  index,
}: Readonly<EstateChoiceCardProps>) {
  const [imageFailed, setImageFailed] = useState(false);
  const representativeImage = estate.listings[0]?.imageSrc;
  const hasImage = representativeImage && !imageFailed;
  const categoryCount = estate.listings.length;

  return (
    <Link
      aria-label={`View ${categoryCount} property ${
        categoryCount === 1 ? "category" : "categories"
      } in ${estate.name}`}
      className="group relative isolate block aspect-[4/3] overflow-hidden rounded-[4px] bg-brand-navy text-white shadow-[0_20px_44px_-28px_rgba(6,37,89,0.7)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_26px_52px_-26px_rgba(6,37,89,0.78)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      href={`/properties?estate=${encodeURIComponent(estate.id)}`}
    >
      {hasImage ? (
        <Image
          alt={`Illustrative property image associated with ${estate.name}; not verified as a photograph of the estate.`}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          fill
          onError={() => setImageFailed(true)}
          sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
          src={representativeImage}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-brand-navy text-center text-white/80">
          <span className="flex flex-col items-center gap-2">
            <Building2 aria-hidden="true" size={32} strokeWidth={1.5} />
            <span className="text-sm font-semibold">Photo pending</span>
          </span>
        </div>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/65 to-brand-navy/5"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-brand-navy/55 to-transparent"
      />

      <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3 sm:inset-x-5 sm:top-5">
        <span className="border border-white/25 bg-brand-navy/85 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-white">
          {hasImage ? "Illustrative image" : "Image unavailable"}
        </span>
        <span className="font-mono text-xs font-semibold tabular-nums text-white/85">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
        <p className="mb-2 text-[0.65rem] font-bold uppercase tracking-[0.17em] text-white/75">
          Estate
        </p>
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-heading text-2xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-3xl">
              {estate.name}
            </h2>
            <p className="mt-2 flex items-start gap-2 text-sm leading-5 text-white/85">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-brand-orange-logo"
                size={16}
              />
              <span className="line-clamp-2">{estate.locationShown}</span>
            </p>
          </div>
          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-orange text-white transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
          >
            <ArrowUpRight size={20} />
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/25 pt-3">
          <span className="text-xs font-semibold text-white/85">
            {categoryCount} flyer-listed{" "}
            {categoryCount === 1 ? "category" : "categories"}
          </span>
          <span className="text-xs font-bold text-white transition-colors group-hover:text-brand-orange-logo">
            View properties
          </span>
        </div>
      </div>
    </Link>
  );
}
