"use client";

import dynamic from "next/dynamic";

interface LeafletMapProps {
  center: [number, number];
  zoom: number;
  approximateAreaLabel?: string;
}

const LeafletMapView = dynamic(
  () => import("@/components/maps/leaflet-map-view"),
  {
    ssr: false,
    loading: () => (
      <div
        aria-live="polite"
        className="grid h-full min-h-[22rem] place-items-center bg-brand-ivory text-sm text-brand-navy/70"
        role="status"
      >
        Loading map…
      </div>
    ),
  },
);

/** Defers Leaflet browser APIs until the map is mounted on the client. */
export default function LeafletMap({
  center,
  zoom,
  approximateAreaLabel,
}: Readonly<LeafletMapProps>) {
  return (
    <LeafletMapView
      approximateAreaLabel={approximateAreaLabel}
      center={center}
      zoom={zoom}
    />
  );
}
