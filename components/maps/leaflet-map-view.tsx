"use client";

import { CircleMarker, MapContainer, Popup, TileLayer } from "react-leaflet";

interface LeafletMapViewProps {
  center: [number, number];
  zoom: number;
  approximateAreaLabel?: string;
}

/** Renders shared Leaflet tiles and an optional approximate-area marker. */
export default function LeafletMapView({
  center,
  zoom,
  approximateAreaLabel,
}: Readonly<LeafletMapViewProps>) {
  return (
    <MapContainer
      center={center}
      className="h-full min-h-[22rem] w-full"
      scrollWheelZoom={false}
      zoom={zoom}
      zoomControl
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {approximateAreaLabel ? (
        <CircleMarker
          center={center}
          pathOptions={{
            color: "#062559",
            fillColor: "#B8530F",
            fillOpacity: 0.9,
            weight: 2,
          }}
          radius={9}
        >
          <Popup>{approximateAreaLabel}</Popup>
        </CircleMarker>
      ) : null}
    </MapContainer>
  );
}
