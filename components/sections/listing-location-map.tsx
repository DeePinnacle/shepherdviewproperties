import { ArrowUpRight, MapPin } from "lucide-react";
import LeafletMap from "@/components/maps/leaflet-map";

interface ListingLocationMapProps {
  estateName: string;
  locationShown: string;
  center: [number, number];
  zoom: number;
  hasApproximateArea: boolean;
}

/** Shows the estate's mapped area between property details and other listings. */
export default function ListingLocationMap({
  estateName,
  locationShown,
  center,
  zoom,
  hasApproximateArea,
}: Readonly<ListingLocationMapProps>) {
  const searchUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(
    `${locationShown}, Abuja, Nigeria`,
  )}`;

  return (
    <section
      aria-labelledby="listing-location-map-title"
      className="bg-brand-ivory px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange">
              Approximate area
            </p>
            <h2
              className="mt-2 font-heading text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
              id="listing-location-map-title"
            >
              {estateName}
            </h2>
            <p className="mt-2 flex items-start gap-2 text-sm leading-6 text-foreground/80 sm:text-base">
              <MapPin
                aria-hidden="true"
                className="mt-1 shrink-0 text-brand-orange"
                size={18}
              />
              <span>{locationShown}</span>
            </p>
          </div>
          <a
            className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-orange underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
            href={searchUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            Search location on OpenStreetMap
            <ArrowUpRight aria-hidden="true" size={16} />
            <span className="sr-only">Opens in a new tab</span>
          </a>
        </div>

        <div
          aria-label={`Map showing the approximate area for ${estateName}`}
          className="h-[26rem] w-full overflow-hidden border border-brand-navy/10 bg-white shadow-sm sm:h-[32rem] lg:h-[36rem]"
          role="region"
        >
          <LeafletMap
            approximateAreaLabel={
              hasApproximateArea
                ? `Approximate ${estateName} area only; the exact property location has not been verified.`
                : undefined
            }
            center={center}
            zoom={zoom}
          />
        </div>

        <p className="mt-3 text-xs leading-5 text-muted-foreground">
          {hasApproximateArea
            ? "The map marker shows an approximate district area, not the exact property site. Listing locations and flyer details remain unverified."
            : "The map shows the broader Abuja area because no reliable district-level map location is available. The exact property site has not been verified."}
        </p>
      </div>
    </section>
  );
}
