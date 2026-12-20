import LeafletMap from "@/components/maps/leaflet-map";
import { abujaMapCenter } from "@/lib/constants/contact-map";

/** Displays the city-level Abuja map on the contact page. */
export default function ContactMap() {
  return (
    <div
      aria-label="Interactive map showing Abuja, FCT"
      className="h-[22rem] w-full overflow-hidden border border-brand-navy/10 bg-brand-ivory sm:h-[26rem]"
      role="region"
    >
      <LeafletMap center={abujaMapCenter} zoom={11} />
    </div>
  );
}
