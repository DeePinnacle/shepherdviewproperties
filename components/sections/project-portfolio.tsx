import {
  ArrowRight,
  ArrowUpRight,
  CircleHelp,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import ProjectPortfolioPhoto from "@/components/sections/project-portfolio-photo";
import type { HomepageEstateCard } from "@/features/estates/types/homepage-estate";

interface ProjectPortfolioProps {
  estates: HomepageEstateCard[];
}

function getEstatePropertiesHref(estateId: string) {
  return `/properties?estate=${encodeURIComponent(estateId)}`;
}

function FeaturedEstateCard({
  estate,
}: Readonly<{ estate: HomepageEstateCard }>) {
  return (
    <Link
      aria-label={`View unverified property information for ${estate.name}`}
      className="group relative isolate flex min-h-[30rem] overflow-hidden rounded-md bg-brand-navy text-white shadow-[0_18px_42px_-22px_rgba(6,37,89,0.65)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange sm:min-h-[32rem]"
      href={getEstatePropertiesHref(estate.id)}
    >
      <ProjectPortfolioPhoto
        alt="Two-bedroom fully detached bungalow"
        fallbackLabel="Bungalow photograph unavailable"
        sizes="(max-width: 1023px) 100vw, 42vw"
        src="/listings/2-Bedroom-Fully-Detached-Bungalow.jpg"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/65 to-brand-navy/5"
      />
      <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-brand-orange px-3 py-2 text-xs font-bold text-white sm:left-6 sm:top-6">
        <CircleHelp aria-hidden="true" size={15} />
        Unverified flyer information
      </div>

      <div className="relative mt-auto w-full p-5 sm:p-6 lg:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/75">
          Featured estate
        </p>
        <h3 className="mt-2 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
          {estate.name}
        </h3>
        <p className="mt-2 flex items-start gap-2 text-sm leading-6 text-white/85">
          <MapPin
            aria-hidden="true"
            className="mt-1 shrink-0 text-brand-orange-logo"
            size={17}
          />
          <span>{estate.locationShown}</span>
        </p>
        <p className="mt-4 max-w-lg text-sm leading-6 text-white/75">
          Property categories are listed for this estate in supplied marketing
          material. Development status, availability and current details need
          confirmation.
        </p>
        <span className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-brand-navy transition-colors group-hover:bg-brand-orange group-hover:text-white">
          View property information
          <ArrowRight
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
            size={17}
          />
        </span>
      </div>
    </Link>
  );
}

function EstatePortfolioCard({
  estate,
}: Readonly<{ estate: HomepageEstateCard }>) {
  return (
    <Link
      aria-label={`View unverified property information for ${estate.name}`}
      className="group flex min-w-0 flex-col overflow-hidden rounded-md bg-white shadow-[0_12px_30px_-20px_rgba(6,37,89,0.5)] transition-shadow duration-300 hover:shadow-[0_18px_36px_-18px_rgba(6,37,89,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
      href={getEstatePropertiesHref(estate.id)}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-brand-ivory">
        <ProjectPortfolioPhoto
          alt=""
          fallbackLabel="Photo pending"
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 26vw"
          src={estate.imageSrc}
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-brand-orange px-3 py-1.5 text-[0.65rem] font-bold text-white sm:text-xs">
          <CircleHelp aria-hidden="true" size={13} />
          Unverified
        </span>
        <span className="absolute bottom-3 right-3 bg-brand-navy/85 px-2.5 py-1 text-[0.65rem] font-semibold text-white">
          Illustrative image
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-4 lg:p-5">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-brand-orange sm:text-xs">
          Estate
        </p>
        <h3 className="mt-1 font-heading text-xl font-semibold leading-snug text-brand-navy sm:text-[1.35rem]">
          {estate.name}
        </h3>
        <p className="mt-2 flex items-start gap-1.5 text-xs leading-5 text-muted-foreground sm:text-sm">
          <MapPin
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-brand-navy"
            size={15}
          />
          <span>{estate.locationShown}</span>
        </p>
        <span className="mt-auto flex min-h-11 items-end justify-between gap-2 pt-3 text-xs font-bold text-brand-navy sm:text-sm">
          View property information
          <ArrowUpRight
            aria-hidden="true"
            className="shrink-0 text-brand-orange transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            size={17}
          />
        </span>
      </div>
    </Link>
  );
}

/** Presents estate information in the requested featured-and-grid portfolio layout. */
export default function ProjectPortfolio({
  estates,
}: Readonly<ProjectPortfolioProps>) {
  const [featuredEstate, ...otherEstates] = estates;

  if (!featuredEstate) {
    return null;
  }

  return (
    <section
      aria-labelledby="project-portfolio-title"
      className="relative isolate overflow-hidden bg-brand-ivory px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
      id="projects-portfolio"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/project.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-brand-ivory/75 via-brand-ivory/55 to-brand-ivory/70"
      />
      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-7 bg-brand-orange" />
            <p className="rounded-full bg-white px-4 py-2 text-xs font-bold text-brand-navy shadow-sm sm:text-sm">
              Our Projects
            </p>
            <span aria-hidden="true" className="h-px w-7 bg-brand-orange" />
          </div>
          <h2
            className="mt-4 font-heading text-4xl font-semibold leading-tight tracking-[-0.03em] text-brand-navy sm:text-5xl lg:text-6xl"
            id="project-portfolio-title"
          >
            Our Projects &{" "}
            <span className="text-brand-orange">Portfolio</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
            Explore estate information and property categories shown in
            Shepherd View Properties&apos; marketing material. Project status,
            availability and imagery are not yet verified.
          </p>
        </header>

        <div className="mt-9 grid gap-4 lg:mt-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-5">
          <FeaturedEstateCard estate={featuredEstate} />
          <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            {otherEstates.slice(0, 4).map((estate) => (
              <EstatePortfolioCard estate={estate} key={estate.id} />
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4 sm:mt-10 sm:gap-6">
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/15 sm:block"
          />
          <Link
            className="group inline-flex min-h-11 items-center gap-3 rounded-full bg-brand-navy px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange sm:px-8"
            href="/properties"
          >
            Explore More Estates
            <ArrowRight
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
              size={17}
            />
          </Link>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/15 sm:block"
          />
        </div>
      </div>
    </section>
  );
}
