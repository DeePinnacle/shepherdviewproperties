import { abujaMapCenter } from "@/lib/constants/contact-map";

// OSM administrative-area results only; these points represent districts, not properties.
export interface EstateMapLocation {
  center: [number, number];
  zoom: number;
  hasApproximateArea: boolean;
}

const approximateEstateMapLocations: Partial<
  Record<string, EstateMapLocation>
> = {
  "city-view-residence": {
    center: [9.011248, 7.507273],
    zoom: 13,
    hasApproximateArea: true,
  },
  "smart-city-asokoro-extension": {
    center: [9.042346, 7.519686],
    zoom: 13,
    hasApproximateArea: true,
  },
  "paradise-valley-kuje": {
    center: [8.698442, 7.300499],
    zoom: 12,
    hasApproximateArea: true,
  },
  "paradise-valley-kuje-phase-2": {
    center: [8.698442, 7.300499],
    zoom: 12,
    hasApproximateArea: true,
  },
};

/** Returns approximate locality centers where available, otherwise Abuja overview. */
export function getEstateMapLocation(estateId: string): EstateMapLocation {
  return (
    approximateEstateMapLocations[estateId] ?? {
      center: abujaMapCenter,
      zoom: 10,
      hasApproximateArea: false,
    }
  );
}
