import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Building2, MapPin, Ruler } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PropertyDetailGallery from "@/components/animation/property-detail-gallery";
import PropertyDetailReveal from "@/components/animation/property-detail-reveal";
import EstateListingFilter from "@/components/sections/estate-listing-filter";
import {
  getEstatePropertyBySlug,
  getEstatePropertySlugs,
} from "@/features/estates/data/estate-accessors";
import { site } from "@/lib/config/site";

interface EstatePropertyPageProps {
  params: Promise<{ slug: string }>;
}

const formatFlyerAmount = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export async function generateStaticParams() {
  const slugs = await getEstatePropertySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: EstatePropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await getEstatePropertyBySlug(slug);

  if (!result) {
    return { title: "Property not found" };
  }

  return {
    title: result.listing.title,
    description: `${result.listing.title} in ${result.estate.name}, ${result.estate.locationShown}.`,
  };
}

function EstatePropertyFallback() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading property details"
      className="min-h-screen bg-white"
    >
      <div
        aria-hidden="true"
        className="h-[29rem] bg-brand-navy sm:h-[36rem] lg:h-[31rem]"
      />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <p className="text-sm text-muted-foreground">
          Loading property details...
        </p>
        <div
          aria-hidden="true"
          className="mt-5 h-10 max-w-3xl animate-pulse bg-slate-200"
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.9fr)_minmax(18rem,0.75fr)] lg:gap-5">
          <div
            aria-hidden="true"
            className="aspect-[4/3] animate-pulse bg-slate-100"
          />
          <div
            aria-hidden="true"
            className="min-h-72 animate-pulse bg-slate-100"
          />
        </div>
      </div>
    </main>
  );
}

export default function EstatePropertyPage({
  params,
}: EstatePropertyPageProps) {
  return (
    <Suspense fallback={<EstatePropertyFallback />}>
      <EstatePropertyContent params={params} />
    </Suspense>
  );
}

async function EstatePropertyContent({
  params,
}: EstatePropertyPageProps) {
  const { slug } = await params;
  const result = await getEstatePropertyBySlug(slug);

  if (!result) {
    notFound();
  }

  const { estate, listing } = result;
  const otherListings = estate.listings.filter(
    (estateListing) => estateListing.id !== listing.id,
  );
  const whatsappNumber = site.contact.whatsapp.value.replace(/\D/g, "");
  const whatsappMessage = `Hello ${site.shortName}, I am interested in "${listing.title}" at ${estate.name}. Please confirm current availability, amounts and details.`;
  const whatsappUrl =
    !site.contact.whatsapp.isPlaceholder && whatsappNumber.length > 0
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
      : undefined;

  return (
    <main className="relative isolate min-h-screen bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[29rem] bg-brand-navy sm:h-[36rem] lg:h-[31rem]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <section
          aria-labelledby="property-title"
          className="pt-7 text-white sm:pt-10"
        >
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/65 sm:text-sm">
              <li>
                <Link className="transition-colors hover:text-white" href="/">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  className="transition-colors hover:text-white"
                  href="/#estate-showcase-title"
                >
                  Estates
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                {listing.title}
              </li>
            </ol>
          </nav>

          <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-orange-logo">
                {estate.name}
              </p>
              <h1
                className="mt-2 max-w-4xl border-l-4 border-brand-orange pl-4 font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
                id="property-title"
              >
                {listing.title}
              </h1>
              <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-white/80 sm:text-base">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-brand-orange-logo"
                  size={17}
                />
                <span>{estate.locationShown}</span>
              </p>
              <p className="mt-4 inline-flex min-h-7 items-center bg-brand-orange px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white sm:text-xs">
                Unverified flyer information
              </p>
            </div>

            <div className="lg:min-w-64 lg:pb-1 lg:text-right">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/65">
                Amounts shown in source
              </p>
              <ul className="mt-2 space-y-1">
                {listing.priceOptions.map((option) => (
                  <li
                    className="flex items-baseline justify-between gap-4 lg:justify-end"
                    key={option.label}
                  >
                    <span className="text-xs text-white/70 lg:hidden">
                      {option.label}
                    </span>
                    <span className="font-heading text-2xl font-semibold tabular-nums sm:text-3xl">
                      {formatFlyerAmount.format(option.amount)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <div className="relative z-10 mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.9fr)_minmax(18rem,0.75fr)] lg:gap-5">
          <div className="overflow-hidden border border-white/15 bg-white shadow-xl shadow-black/20">
            <PropertyDetailGallery
              estateName={estate.name}
              listing={listing}
            />
          </div>

          <aside className="flex flex-col border border-brand-navy/10 bg-white p-5 text-brand-navy shadow-xl shadow-black/10 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange">
              Listing enquiry
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold leading-tight sm:text-3xl">
              Ask us about this property
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Confirm current availability, the amount basis and property
              details directly with Shepherd View Properties.
            </p>

            {whatsappUrl ? (
              <a
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 bg-brand-orange px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                href={whatsappUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                Message on WhatsApp
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            ) : (
              <p className="mt-6 border border-brand-navy/15 px-4 py-3 text-sm text-muted-foreground">
                WhatsApp contact details to be confirmed.
              </p>
            )}
            {whatsappUrl && (
              <p className="mt-2 text-center text-xs text-muted-foreground">
                Opens WhatsApp in a new tab.
              </p>
            )}
            <Link
              className="mt-3 inline-flex min-h-11 items-center justify-center border border-brand-navy/20 px-4 py-2 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-navy hover:bg-brand-navy/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              href="/#estate-showcase-title"
            >
              Browse estate listings
            </Link>
          </aside>
        </div>
      </div>

      <PropertyDetailReveal>
        <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-12 lg:grid-cols-3 lg:gap-8">
          <div className="min-w-0 lg:col-span-3">
            <dl
              aria-label="Property information"
              className="grid gap-px border border-brand-navy/10 bg-brand-navy/10 sm:grid-cols-3"
              data-property-detail-reveal
            >
              <div className="flex items-center gap-3 bg-slate-50 px-4 py-4 sm:px-5">
                <Ruler
                  aria-hidden="true"
                  className="shrink-0 text-brand-navy"
                  size={21}
                  strokeWidth={1.6}
                />
                <div>
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground">
                    Area shown
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold tabular-nums text-brand-navy">
                    {listing.areaShown.toLocaleString("en-NG")} {listing.areaUnit}
                  </dd>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 px-4 py-4 sm:px-5">
                <Building2
                  aria-hidden="true"
                  className="shrink-0 text-brand-navy"
                  size={21}
                  strokeWidth={1.6}
                />
                <div>
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground">
                    Area basis
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-brand-navy">
                    Unconfirmed
                  </dd>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 px-4 py-4 sm:px-5">
                <MapPin
                  aria-hidden="true"
                  className="shrink-0 text-brand-navy"
                  size={21}
                  strokeWidth={1.6}
                />
                <div>
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground">
                    Estate
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-brand-navy">
                    {estate.name}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
          <section
            aria-labelledby="property-overview"
            data-property-detail-reveal
          >
            <h2
              className="font-heading text-2xl font-semibold text-brand-navy sm:text-3xl"
              id="property-overview"
            >
              Overview
            </h2>
            <p className="mt-3 text-sm leading-6 text-foreground/80 sm:text-base sm:leading-7">
              This listing is based on information shown in the source flyer.
              Confirm current availability, amounts and property specifications
              with Shepherd View Properties.
            </p>
          </section>

          <section
            aria-labelledby="listing-information"
            data-property-detail-reveal
          >
            <h2
              className="font-heading text-2xl font-semibold text-brand-navy sm:text-3xl"
              id="listing-information"
            >
              Key features
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              <li className="border border-brand-navy/10 bg-slate-50 p-3">
                <Ruler
                  aria-hidden="true"
                  className="mb-2 text-brand-navy"
                  size={20}
                  strokeWidth={1.6}
                />
                <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground">
                  Area shown
                </p>
                <p className="mt-1 text-sm font-semibold tabular-nums text-brand-navy">
                  {listing.areaShown.toLocaleString("en-NG")} {listing.areaUnit}
                </p>
              </li>
              <li className="border border-brand-navy/10 bg-slate-50 p-3">
                <Building2
                  aria-hidden="true"
                  className="mb-2 text-brand-navy"
                  size={20}
                  strokeWidth={1.6}
                />
                <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground">
                  Area basis
                </p>
                <p className="mt-1 text-sm font-semibold text-brand-navy">
                  Unconfirmed
                </p>
              </li>
              <li className="border border-brand-navy/10 bg-slate-50 p-3">
                <MapPin
                  aria-hidden="true"
                  className="mb-2 text-brand-navy"
                  size={20}
                  strokeWidth={1.6}
                />
                <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground">
                  Estate
                </p>
                <p className="mt-1 text-sm font-semibold text-brand-navy">
                  {estate.name}
                </p>
              </li>
              <li className="border border-brand-navy/10 bg-slate-50 p-3">
                <Building2
                  aria-hidden="true"
                  className="mb-2 text-brand-navy"
                  size={20}
                  strokeWidth={1.6}
                />
                <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground">
                  Listing category
                </p>
                <p className="mt-1 text-sm font-semibold leading-snug text-brand-navy">
                  {listing.title}
                </p>
              </li>
            </ul>
          </section>

          <aside
            aria-labelledby="property-location"
            className="border border-brand-navy/10 bg-slate-50 p-5 sm:p-6"
            data-property-detail-reveal
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange">
              Location
            </p>
            <h2
              className="mt-2 font-heading text-2xl font-semibold text-brand-navy sm:text-3xl"
              id="property-location"
            >
              {estate.name}
            </h2>
            <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-foreground/80 sm:text-base sm:leading-7">
              <MapPin
                aria-hidden="true"
                className="mt-1 shrink-0 text-brand-orange"
                size={18}
              />
              <span>{estate.locationShown}</span>
            </p>
            <p className="mt-4 border-t border-brand-navy/10 pt-3 text-xs leading-relaxed text-muted-foreground">
              Location is shown as provided; no map location has been verified.
            </p>
          </aside>

          <div
            className="border-t border-brand-navy/10 pt-5 lg:col-span-2"
            data-property-detail-reveal
          >
            <Link
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-navy transition-colors hover:text-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              href="/#estate-showcase-title"
            >
              View other estate listings
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </PropertyDetailReveal>

      <EstateListingFilter
        estateId={estate.id}
        estateName={estate.name}
        listings={otherListings}
      />
    </main>
  );
}
