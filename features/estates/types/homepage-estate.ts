export interface EstatePriceOption {
  label: string;
  amount: number;
}

export interface EstatePropertyListing {
  id: string;
  slug: string;
  title: string;
  areaShown: number;
  areaUnit: "sqm";
  areaBasis: "unconfirmed";
  priceBasis: "unconfirmed";
  priceOptions: EstatePriceOption[];
  imageSrc: string;
  isIllustrativeImage: boolean;
  isPublished: true;
  verificationStatus: "verified";
}

export interface EstateWithListings {
  id: string;
  name: string;
  locationShown: string;
  listings: EstatePropertyListing[];
  isPublished: true;
  verificationStatus: "verified";
}

export interface HomepageEstateCard {
  id: string;
  name: string;
  locationShown: string;
  imageSrc: string;
}
