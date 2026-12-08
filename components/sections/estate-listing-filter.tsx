"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import EstateListingPhoto from "@/components/animation/estate-listing-photo";
import type { EstatePropertyListing } from "@/features/estates/types/homepage-estate";

type AreaFilter = "all" | "under-250" | "250-499" | "500-plus";

function isAreaFilter(value: string): value is AreaFilter {
  return (
    value === "all" ||
    value === "under-250" ||
    value === "250-499" ||
    value === "500-plus"
  );
}

const formatFlyerAmount = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export default function EstateListingFilter({
  estateId,
  estateName,
  listings,
}: Readonly<{
  estateId: string;
  estateName: string;
  listings: EstatePropertyListing[];
}>) {
  const [query, setQuery] = useState("");
  const [areaFilter, setAreaFilter] = useState<AreaFilter>("all");
  const searchId = `estate-listing-search-${estateId}`;
  const areaId = `estate-listing-area-${estateId}`;

  const filteredListings = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("en");

    return listings.filter((listing) => {
      const matchesQuery = listing.title
        .toLocaleLowerCase("en")
        .includes(normalizedQuery);
      const matchesArea =
        areaFilter === "all" ||
        (areaFilter === "under-250" && listing.areaShown < 250) ||
        (areaFilter === "250-499" &&
          listing.areaShown >= 250 &&
          listing.areaShown < 500) ||
        (areaFilter === "500-plus" && listing.areaShown >= 500);

      return matchesQuery && matchesArea;
    });
  }, [areaFilter, listings, query]);

  return (
    <section
      aria-labelledby={`estate-listings-title-${estateId}`}
      className="border-t border-brand-navy/10 bg-white px-4 py-14 sm:px-6 sm:py-18"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-orange">
              More from {estateName}
            </p>
            <h2
              className="mt-2 font-heading text-3xl font-semibold text-brand-navy sm:text-4xl"
              id={`estate-listings-title-${estateId}`}
            >
              Other listings in this estate
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              Search by listing title or filter by the area figure shown in the
              source. Area basis has not been confirmed.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:min-w-[26rem]">
            <div>
              <label
                className="mb-1.5 block text-xs font-semibold text-brand-navy"
                htmlFor={searchId}
              >
                Search listings
              </label>
              <div className="flex min-h-11 items-center gap-2 border border-brand-navy/20 bg-white px-3 focus-within:border-brand-navy">
                <Search
                  aria-hidden="true"
                  className="shrink-0 text-brand-navy/65"
                  size={17}
                />
                <input
                  className="min-w-0 flex-1 bg-transparent text-sm text-brand-navy outline-none placeholder:text-muted-foreground"
                  id={searchId}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by property type"
                  type="search"
                  value={query}
                />
              </div>
            </div>
            <div>
              <label
                className="mb-1.5 block text-xs font-semibold text-brand-navy"
                htmlFor={areaId}
              >
                Area shown
              </label>
              <select
                className="min-h-11 w-full border border-brand-navy/20 bg-white px-3 text-sm text-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                id={areaId}
                onChange={(event) => {
                  const value = event.currentTarget.value;
                  if (isAreaFilter(value)) {
                    setAreaFilter(value);
                  }
                }}
                value={areaFilter}
              >
                <option value="all">Any area</option>
                <option value="under-250">Under 250 sqm</option>
                <option value="250-499">250–499 sqm</option>
                <option value="500-plus">500 sqm or more</option>
              </select>
            </div>
          </div>
        </div>

        <p
          aria-live="polite"
          className="mt-6 text-xs font-medium text-muted-foreground"
        >
          Showing {filteredListings.length} of {listings.length} listings
        </p>

        {filteredListings.length > 0 ? (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredListings.map((listing) => (
              <article
                className="overflow-hidden border border-brand-navy/10 bg-white shadow-sm"
                key={listing.id}
              >
                <EstateListingPhoto listing={listing} />
                <div className="p-4 sm:p-5">
                  <p className="text-[0.65rem] font-bold uppercase tracking-wider text-brand-orange">
                    Unverified flyer information
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-semibold leading-snug text-brand-navy">
                    {listing.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Area shown: {listing.areaShown.toLocaleString("en-NG")}{" "}
                    {listing.areaUnit}; basis unconfirmed
                  </p>
                  <dl className="mt-4 space-y-2 border-t border-brand-navy/10 pt-3">
                    {listing.priceOptions.map((option) => (
                      <div
                        className="flex items-baseline justify-between gap-3"
                        key={option.label}
                      >
                        <dt className="text-xs text-muted-foreground">
                          {option.label}
                        </dt>
                        <dd className="shrink-0 text-right text-sm font-bold tabular-nums text-brand-navy">
                          {formatFlyerAmount.format(option.amount)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    className="mt-4 inline-flex min-h-11 w-full items-center justify-center border border-brand-navy px-4 py-2 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                    href={`/properties/${listing.slug}`}
                  >
                    View listing details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-4 border border-brand-navy/10 bg-slate-50 px-5 py-8 text-sm text-muted-foreground">
            No other listings in this estate match those filters.
          </p>
        )}
      </div>
    </section>
  );
}
