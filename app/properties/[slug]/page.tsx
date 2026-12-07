import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import EstateListingPhoto from "@/components/animation/estate-listing-photo";
import {
  getEstatePropertyBySlug,
  getEstatePropertySlugs,
} from "@/features/estates/data/estate-accessors";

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

export default async function EstatePropertyPage({
  params,
}: EstatePropertyPageProps) {
  const { slug } = await params;
  const result = await getEstatePropertyBySlug(slug);

  if (!result) {
    notFound();
  }

  const { estate, listing } = result;

  return (
    <main className="min-h-screen bg-gradient-to-br from-brand-ivory via-white to-slate-50">
      <header className="border-b border-brand-navy/10 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            aria-label="Shepherd View Properties home"
            className="font-heading text-xl font-semibold text-brand-navy sm:text-2xl"
            href="/"
          >
            Shepherd View Properties
          </Link>
          <Link
            className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-brand-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
            href="/contact"
          >
            Make an inquiry
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm">
          <ol className="flex flex-wrap items-center gap-2 text-muted-foreground">
            <li>
              <Link className="hover:text-brand-orange" href="/">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link className="hover:text-brand-orange" href="/#estate-showcase-title">
                Estates
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-brand-navy" aria-current="page">
              {listing.title}
            </li>
          </ol>
        </nav>

        <Link
          className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-navy transition-colors hover:text-brand-orange"
          href="/"
        >
          <ArrowLeft aria-hidden="true" size={17} />
          Back to estates
        </Link>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)] lg:items-start">
          <div className="overflow-hidden rounded-md border border-brand-navy/10 bg-white shadow-lg shadow-brand-navy/5">
            <EstateListingPhoto listing={listing} />
          </div>

          <article className="rounded-md border border-brand-navy/10 bg-white/90 p-5 shadow-lg shadow-brand-navy/5 backdrop-blur-sm sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange">
              {estate.name}
            </p>
            <h1 className="mt-2 font-heading text-3xl font-semibold leading-tight tracking-tight text-brand-navy sm:text-4xl">
              {listing.title}
            </h1>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-brand-orange"
                size={17}
              />
              <span>{estate.locationShown}</span>
            </p>

            <div className="mt-6 border-y border-brand-navy/10 py-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Area shown in source
              </p>
              <p className="mt-1 text-lg font-semibold tabular-nums text-brand-navy">
                {listing.areaShown.toLocaleString("en-NG")} {listing.areaUnit}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                The flyer does not specify whether this is plot or building
                area.
              </p>
            </div>

            <div className="mt-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-brand-navy">
                Amounts shown in source
              </h2>
              <ul className="mt-3 space-y-3">
                {listing.priceOptions.map((option) => (
                  <li
                    className="flex items-baseline justify-between gap-4"
                    key={option.label}
                  >
                    <span className="text-sm text-muted-foreground">
                      {option.label}
                    </span>
                    <span className="shrink-0 text-right font-bold tabular-nums text-brand-navy">
                      {formatFlyerAmount.format(option.amount)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                The amount basis and current availability should be confirmed
                directly with Shepherd View Properties.
              </p>
            </div>

            <Link
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-brand-orange px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              href="/contact"
            >
              Ask about this listing
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </article>
        </div>
      </div>
    </main>
  );
}
