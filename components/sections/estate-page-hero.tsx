import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { EstatePriceOption } from "@/features/estates/types/homepage-estate";

interface EstatePageHeroProps {
  estateName: string;
  estateSlug: string;
  imageSrc: string;
  imageAlt: string;
  location: string;
  title: string;
  listingTitle?: string;
  priceOptions?: EstatePriceOption[];
}

const amountFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

/** Reusable image hero and breadcrumb for estate and estate-listing pages. */
export default function EstatePageHero({
  estateName,
  estateSlug,
  imageSrc,
  imageAlt,
  location,
  title,
  listingTitle,
  priceOptions = [],
}: Readonly<EstatePageHeroProps>) {
  return (
    <section
      aria-labelledby="estate-page-title"
      className="relative isolate flex min-h-[25rem] items-end overflow-hidden bg-brand-navy text-white sm:min-h-[28rem] lg:min-h-[31rem]"
    >
      <Image
        alt={imageAlt}
        className="object-cover"
        fill
        preload
        sizes="100vw"
        src={imageSrc}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,#062559_0%,rgba(6,37,89,0.96)_34%,rgba(6,37,89,0.78)_55%,rgba(6,37,89,0.32)_80%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-brand-navy/45 via-transparent to-brand-navy/10"
      />

      <div className="relative mx-auto grid w-full max-w-7xl gap-8 px-5 pb-9 pt-24 sm:px-8 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:px-12 lg:pb-14">
        <div className="max-w-3xl">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/75 sm:text-sm">
              <li>
                <Link
                  className="min-h-8 inline-flex items-center transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange-logo"
                  href="/"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  className="min-h-8 inline-flex items-center transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange-logo"
                  href="/properties"
                >
                  Properties
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              {listingTitle ? (
                <>
                  <li>
                    <Link
                      className="min-h-8 inline-flex items-center transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange-logo"
                      href={`/properties?estate=${encodeURIComponent(estateSlug)}`}
                    >
                      {estateName}
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-white">
                    {listingTitle}
                  </li>
                </>
              ) : (
                <li aria-current="page" className="text-white">
                  {estateName}
                </li>
              )}
            </ol>
          </nav>

          <p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-brand-orange-logo sm:text-sm">
            {listingTitle ? estateName : "Explore this estate"}
          </p>
          <h1
            className="mt-2 font-heading text-4xl font-semibold leading-tight tracking-[-0.025em] sm:text-5xl lg:text-6xl"
            id="estate-page-title"
          >
            {title}
          </h1>
          <p className="mt-4 flex max-w-2xl items-start gap-2 text-sm leading-6 text-white/85 sm:text-base">
            <MapPin
              aria-hidden="true"
              className="mt-1 shrink-0 text-brand-orange-logo"
              size={17}
            />
            <span>{location}</span>
          </p>
          <p className="mt-4 inline-flex min-h-8 items-center bg-brand-orange px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white sm:text-xs">
            Unverified flyer information
          </p>
        </div>

        {priceOptions.length > 0 && (
          <div className="max-w-md border-l-2 border-brand-orange pl-4 lg:min-w-64 lg:pb-1 lg:text-right">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/75">
              Amounts shown in source
            </p>
            <ul className="mt-2 space-y-1">
              {priceOptions.map((option) => (
                <li
                  className="flex items-baseline justify-between gap-4 lg:justify-end"
                  key={option.label}
                >
                  <span className="text-xs text-white/75">
                    {option.label}
                  </span>
                  <span className="font-heading text-xl font-semibold tabular-nums sm:text-2xl">
                    {amountFormatter.format(option.amount)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
