import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Suspense } from "react";
import EstateListingPhoto from "@/components/animation/estate-listing-photo";
import EstatePageHero from "@/components/sections/estate-page-hero";
import {
  getHomepageEstates,
} from "@/features/estates/data/estate-accessors";
import type { EstateWithListings } from "@/features/estates/types/homepage-estate";

export const metadata: Metadata = {
  title: "Properties by Estate",
  description:
    "Browse property information associated with Shepherd View Properties estates in Abuja.",
};

interface PropertiesPageProps {
  searchParams: Promise<{ estate?: string | string[] }>;
}

function EstateChoices({
  estates,
  invalidEstate,
}: Readonly<{
  estates: EstateWithListings[];
  invalidEstate: boolean;
}>) {
  return (
    <section
      aria-labelledby="estate-choices-title"
      className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16"
    >
      {invalidEstate && (
        <p
          className="mb-6 border-l-4 border-brand-orange bg-brand-ivory px-4 py-3 text-sm text-brand-navy"
          role="status"
        >
          We couldn&apos;t find that estate. Choose one below to view its
          associated property information.
        </p>
      )}
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-orange">
        Properties
      </p>
      <h1
        className="mt-2 font-heading text-4xl font-semibold text-brand-navy sm:text-5xl"
        id="estate-choices-title"
      >
        Browse by estate
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
        Select an estate to view the flyer-listed property categories
        associated with it. Listing details and amounts have not been verified.
      </p>

      <ul className="mt-8 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {estates.map((estate) => (
          <li key={estate.id}>
            <Link
              className="group flex min-h-24 items-center justify-between gap-4 border border-brand-navy/10 bg-brand-ivory px-5 py-4 transition-colors hover:border-brand-orange/50 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              href={`/properties?estate=${encodeURIComponent(estate.id)}`}
            >
              <span>
                <span className="block font-semibold text-brand-navy">
                  {estate.name}
                </span>
                <span className="mt-1 flex items-start gap-1.5 text-xs leading-5 text-muted-foreground">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                    size={14}
                  />
                  {estate.locationShown}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="shrink-0 text-brand-orange transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                size={19}
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function EstateListingResults({
  estate,
  estates,
}: {
  estate: EstateWithListings;
  estates: EstateWithListings[];
}) {
  const amountFormatter = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  });
  const estateIndex = estates.findIndex((item) => item.id === estate.id);
  const previousEstate = estateIndex > 0 ? estates[estateIndex - 1] : undefined;
  const nextEstate =
    estateIndex >= 0 && estateIndex < estates.length - 1
      ? estates[estateIndex + 1]
      : undefined;
  const representativeListing = estate.listings[0];

  if (!representativeListing) {
    throw new Error(
      `Cannot render estate without a representative listing image: ${estate.id}`,
    );
  }

  return (
    <>
      <EstatePageHero
        estateName={estate.name}
        estateSlug={estate.id}
        imageAlt={`Illustrative property image associated with ${estate.name}; not verified as a photograph of the estate.`}
        imageSrc={representativeListing.imageSrc}
        location={estate.locationShown}
        title={estate.name}
      />
      <section
        aria-labelledby="estate-listing-results-title"
        className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14"
      >
        <div className="border-l-4 border-brand-orange bg-brand-ivory px-5 py-5 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange">
            Unverified flyer information
          </p>
          <p className="mt-2 max-w-4xl text-sm leading-6 text-brand-navy/80">
            Property categories, area figures and amounts below are reproduced
            from supplied marketing material. Availability, price basis, exact
            specifications and current terms are not confirmed. Please contact
            Shepherd View Properties to verify them.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-b border-brand-navy/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-orange">
              {estate.locationShown}
            </p>
            <h2
              className="mt-2 font-heading text-3xl font-semibold text-brand-navy sm:text-4xl"
              id="estate-listing-results-title"
            >
              Properties in {estate.name}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            {estate.listings.length} flyer-listed categories
          </p>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {estate.listings.map((listing) => (
            <article
              className="overflow-hidden rounded-lg bg-white shadow-[0_18px_40px_-16px_rgba(6,37,89,0.28)] transition-shadow duration-300 hover:shadow-[0_22px_48px_-14px_rgba(6,37,89,0.34)]"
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
                <div className="mt-4 border-y border-brand-navy/10 py-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Area shown; basis unconfirmed
                  </p>
                  <p className="mt-1 font-semibold tabular-nums text-brand-navy">
                    {listing.areaShown.toLocaleString("en-NG")} {listing.areaUnit}
                  </p>
                </div>
                <dl className="mt-3 space-y-2">
                  {listing.priceOptions.map((option) => (
                    <div
                      className="flex items-baseline justify-between gap-3"
                      key={option.label}
                    >
                      <dt className="text-sm leading-snug text-muted-foreground">
                        {option.label}
                      </dt>
                      <dd className="shrink-0 text-right text-sm font-bold tabular-nums text-brand-navy">
                        {amountFormatter.format(option.amount)}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Link
                  className="mt-5 inline-flex min-h-11 w-full items-center justify-between border-t border-brand-navy/10 pt-3 text-sm font-bold text-brand-navy transition-colors hover:text-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                  href={`/properties/${listing.slug}`}
                >
                  View listing details
                  <ArrowUpRight aria-hidden="true" size={18} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-4 border-t border-brand-navy/15 pt-6 sm:grid-cols-2">
          {previousEstate ? (
            <Link
              className="group flex min-h-20 items-center justify-between gap-4 rounded-md border border-brand-navy/10 px-5 py-4 transition-colors hover:border-brand-orange/50 hover:bg-brand-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              href={`/properties?estate=${encodeURIComponent(previousEstate.id)}`}
            >
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Previous estate
                </span>
                <span className="mt-1 block font-semibold text-brand-navy">
                  {previousEstate.name}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="rotate-[-135deg] text-brand-orange transition-transform group-hover:-translate-x-1"
                size={19}
              />
            </Link>
          ) : (
            <div
              aria-disabled="true"
              className="flex min-h-20 items-center justify-between gap-4 rounded-md border border-brand-navy/10 px-5 py-4 opacity-50"
            >
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Previous estate
                </span>
                <span className="mt-1 block font-semibold text-brand-navy">
                  First estate
                </span>
              </span>
            </div>
          )}

          {nextEstate ? (
            <Link
              className="group flex min-h-20 items-center justify-between gap-4 rounded-md border border-brand-navy/10 px-5 py-4 transition-colors hover:border-brand-orange/50 hover:bg-brand-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              href={`/properties?estate=${encodeURIComponent(nextEstate.id)}`}
            >
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Next estate
                </span>
                <span className="mt-1 block font-semibold text-brand-navy">
                  {nextEstate.name}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="text-brand-orange transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                size={19}
              />
            </Link>
          ) : (
            <div
              aria-disabled="true"
              className="flex min-h-20 items-center justify-between gap-4 rounded-md border border-brand-navy/10 px-5 py-4 opacity-50"
            >
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Next estate
                </span>
                <span className="mt-1 block font-semibold text-brand-navy">
                  Last estate
                </span>
              </span>
            </div>
          )}
        </div>

        <Link
          className="mt-8 inline-flex min-h-11 items-center text-sm font-bold text-brand-navy underline decoration-brand-orange underline-offset-4 transition-colors hover:text-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          href="/#explore-estates"
        >
          Browse all estates
        </Link>
      </section>
    </>
  );
}

function PropertiesPageFallback() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading property information"
      className="min-h-[60vh] bg-white"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <p className="text-sm text-muted-foreground">
          Loading property information...
        </p>
      </div>
    </main>
  );
}

export default function PropertiesPage({ searchParams }: PropertiesPageProps) {
  return (
    <Suspense fallback={<PropertiesPageFallback />}>
      <PropertiesPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function PropertiesPageContent({
  searchParams,
}: PropertiesPageProps) {
  const [params, estates] = await Promise.all([
    searchParams,
    getHomepageEstates(),
  ]);
  const estateParam = params.estate;
  const requestedEstateId =
    typeof estateParam === "string" ? estateParam : undefined;
  const selectedEstate = requestedEstateId
    ? estates.find((estate) => estate.id === requestedEstateId)
    : undefined;

  if (!selectedEstate) {
    return (
      <main className="min-h-[60vh] bg-white">
        <EstateChoices
          estates={estates}
          invalidEstate={Boolean(requestedEstateId)}
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <EstateListingResults estate={selectedEstate} estates={estates} />
    </main>
  );
}
