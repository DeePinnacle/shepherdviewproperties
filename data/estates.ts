import type {
  EstatePriceOption,
  EstatePropertyListing,
  EstateWithListings,
} from "@/features/estates/types/homepage-estate";

function price(label: string, amount: number): EstatePriceOption {
  return { label, amount };
}

function toListingImageSlug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function listing(
  estateId: string,
  id: string,
  title: string,
  areaShown: number,
  priceOptions: EstatePriceOption[],
  imageSrc: string,
): EstatePropertyListing {
  const isIllustrativeImage = imageSrc === undefined;

  return {
    id,
    slug: id,
    title,
    areaShown,
    areaUnit: "sqm",
    areaBasis: "unconfirmed",
    priceBasis: "unconfirmed",
    priceOptions,
    // imageSrc,
    imageSrc:
      imageSrc ?? `/listings/${toListingImageSlug(title)}-${estateId}.png`,
    isIllustrativeImage,
    isPublished: true,
    verificationStatus: "verified",
  };
}

export const estates = [
  {
    id: "avalon-city-phase-2",
    name: "Avalon City Phase 2",
    locationShown: "Ketti Village, after Chief Palace, Ketti, Abuja",
    listings: [
      listing(
        "avalon-city-phase-2",
        "avalon-3-bedroom-semi-detached-bungalow",
        "3-Bedroom Semi-Detached Bungalow",
        250,
        [
          price("Promotional amount shown", 3_600_000),
          price("Initial price", 7_600_000),
        ],
        "/listings/3-bedroom-Semi-Detached.png",
      ),
      listing(
        "avalon-city-phase-2",
        "avalon-4-bedroom-fully-detached-bungalow",
        "4-Bedroom Fully Detached Bungalow",
        350,
        [
          price("Promotional amount shown", 4_600_000),
          price("Initial price", 9_200_000),
        ],
        "/listings/4-Bedroom-fully-detached.png",
      ),
      listing(
        "avalon-city-phase-2",
        "avalon-4-5-bedroom-fully-detached-penthouse",
        "4/5-Bedroom Fully Detached Penthouse",
        500,
        [
          price("Promotional amount shown", 6_600_000),
          price("Initial price", 13_200_000),
        ],
        "/listings/4-5-Bedroom-fully-detached.png",
      ),
      listing(
        "avalon-city-phase-2",
        "avalon-6-9-unit-block-of-flats",
        "6/9-Unit Block of Flats",
        800,
        [
          price("Promotional amount shown", 13_000_000),
          price("Initial price", 26_000_000),
        ],
        "/listings/6-9-Unit-blocks.png",
      ),
    ],
    isPublished: true,
    verificationStatus: "verified",
  },
  {
    id: "city-view-residence",
    name: "City View Residence",
    locationShown: "Guzape II, Abuja",
    listings: [
      listing(
        "city-view-residence",
        "city-view-4-bedroom-semi-detached-duplex",
        "4-Bedroom Semi-Detached Duplex",
        250,
        [price("Amount shown on flyer", 11_000_000)],
        "/listings/4-semi-detached-duplex.png",
      ),
      listing(
        "city-view-residence",
        "city-view-4-5-bedroom-fully-detached-duplex",
        "4/5-Bedroom Fully Detached Duplex",
        500,
        [price("Amount shown on flyer", 22_000_000)],
        "/listings/4-5-fully-detached-duplex.png",
      ),
    ],
    isPublished: true,
    verificationStatus: "verified",
  },
  {
    id: "citylux-estate",
    name: "Citylux Estate",
    locationShown: "Pyakasa, behind Diamond Estate, Abuja",
    listings: [
      listing(
        "citylux-estate",
        "citylux-3-bedroom-terrace-duplex",
        "3-Bedroom Terrace Duplex",
        250,
        [price("Amount shown on flyer", 4_000_000)],
        "/listings/3-bedroom-terrace-duplex.png",
      ),
      listing(
        "citylux-estate",
        "citylux-3-bedroom-penthouse-bungalow",
        "3-Bedroom Penthouse Bungalow",
        400,
        [price("Amount shown on flyer", 7_500_000)],
        "/listings/3-bedroom-penthouse-bungalow.png"
      ),
      listing(
        "citylux-estate",
        "citylux-4-bedroom-fully-detached-duplex-with-bq",
        "4-Bedroom Fully Detached Duplex with BQ",
        500,
        [price("Amount shown on flyer", 9_500_000)],
        "/listings/4-Bedroom-Fully-Detached-Duplex-with-BQ.png"
      ),
    ],
    isPublished: true,
    verificationStatus: "verified",
  },
  {
    id: "dreamcity-maitama-2",
    name: "Dreamcity Maitama 2",
    locationShown:
      "Garu Shere Road, Mpape, behind Police Estate, Maitama 2, Abuja",
    listings: [
      listing(
        "dreamcity-maitama-2",
        "dreamcity-4-bedroom-terrace-duplex",
        "4-Bedroom Terrace Duplex",
        250,
        [
          price("Promotional amount shown", 3_000_000),
          price("Initial price", 6_000_000),
        ],
        "/listings/4-bedroom-terrace-duplex.png"
      ),
      listing(
        "dreamcity-maitama-2",
        "dreamcity-4-bedroom-semi-detached-penthouse-duplex",
        "4-Bedroom Semi-Detached Penthouse Duplex",
        300,
        [
          price("Promotional amount shown", 4_500_000),
          price("Initial price", 9_000_000),
        ],
        "/listings/4-Bedroom-semi-detached-penthouse-duplex.png"
      ),
      listing(
        "dreamcity-maitama-2",
        "dreamcity-4-5-bedroom-fully-detached-duplex-with-bq",
        "4/5-Bedroom Fully Detached Duplex with BQ",
        500,
        [
          price("Promotional amount shown", 6_000_000),
          price("Initial price", 12_000_000),
        ],
        "/listings/45-Bedroom-fully-detached-duplex-with-BQ.png"
      ),
    ],
    isPublished: true,
    verificationStatus: "verified",
  },
  {
    id: "homesphere",
    name: "Homesphere",
    locationShown: "Karsana, Abuja",
    listings: [
      listing(
        "homesphere",
        "homesphere-4-bedroom-terrace-duplex-with-bq",
        "4-Bedroom Terrace Duplex with BQ",
        270,
        [price("Amount shown on flyer", 15_000_000)],
        "/listings/4-Bedroom-terrace-duplex-with-BQ.png"
      ),
      listing(
        "homesphere",
        "homesphere-4-bedroom-semi-detached-duplex-with-bq",
        "4-Bedroom Semi-Detached Duplex with BQ",
        350,
        [price("Amount shown on flyer", 23_000_000)],
        "/listings/4-Bedroom-semi-detached-duplex-with-BQ.png"
      ),
      listing(
        "homesphere",
        "homesphere-4-bedroom-fully-detached-duplex-with-bq",
        "4-Bedroom Fully Detached Duplex with BQ",
        400,
        [price("Amount shown on flyer", 28_000_000)],
        "/listings/4-Bedroom-fully-detached-duplex-with-bq-2.png"
      ),
      listing(
        "homesphere",
        "homesphere-3-bedroom-4-unit-block-of-flats",
        "3-Bedroom 4-Unit Block of Flats",
        1000,
        [price("Amount shown on flyer", 60_000_000)],
        "/listings/3-Bedroom-4-unit-block-of-flats.png"
      ),
    ],
    isPublished: true,
    verificationStatus: "verified",
  },
  {
    id: "paradise-valley-kuje",
    name: "Paradise Valley Kuje",
    locationShown: "City Centre, Pegi, Kuje, Abuja; after Handmaid School",
    listings: [
      listing(
        "paradise-valley-kuje",
        "paradise-kuje-2-bedroom-fully-detached-bungalow",
        "2-Bedroom Fully Detached Bungalow",
        250,
        [
          price("Outright amount shown", 2_500_000),
          price("Initial price", 5_500_000),
        ],
        "/listings/2-Bedroom-fully-detached-bungalow.png"
      ),
      listing(
        "paradise-valley-kuje",
        "paradise-kuje-3-bedroom-fully-detached-bungalow-with-bq",
        "3-Bedroom Fully Detached Bungalow with BQ",
        500,
        [
          price("Outright amount shown", 5_000_000),
          price("Initial price", 7_000_000),
        ],
        "/listings/3-bedroom-bongalow-bq.png"
      ),
      listing(
        "paradise-valley-kuje",
        "paradise-kuje-4-5-bedroom-fully-detached-duplex-with-bq",
        "4/5-Bedroom Fully Detached Duplex with BQ",
        600,
        [
          price("Outright amount shown", 6_000_000),
          price("Initial price", 8_000_000),
        ],
        "/listings/45-Bedroom-fully-detached-duplex-with-b.png"
      ),
      listing(
        "paradise-valley-kuje",
        "paradise-kuje-6-unit-block-of-2-bedroom-flats",
        "6-Unit Block of 2-Bedroom Flats",
        1000,
        [
          price("Outright amount shown", 10_000_000),
          price("Initial price", 12_000_000),
        ],
        "/listings/6-Unit-block-of-2-bedroom-flats.png"
      ),
    ],
    isPublished: true,
    verificationStatus: "verified",
  },
  {
    id: "skyline-exclusive-city",
    name: "Skyline Exclusive City",
    locationShown: "Gousa District, Idu, Abuja",
    listings: [
      listing(
        "skyline-exclusive-city",
        "skyline-2-bedroom-terrace-duplex",
        "2-Bedroom Terrace Duplex",
        150,
        [price("Amount", 5_400_000)],
        "/listings/2-Bedroom-terrace-duplex.png"
      ),
      listing(
        "skyline-exclusive-city",
        "skyline-3-bedroom-terrace-duplex",
        "3-Bedroom Terrace Duplex",
        250,
        [price("Amount", 9_000_000)],
        "/listings/3-Bedroom-terrace-duplex-apt.png"
      ),
      listing(
        "skyline-exclusive-city",
        "skyline-4-bedroom-terrace-duplex",
        "4-Bedroom Terrace Duplex",
        300,
        [price("Amount", 10_800_000)],
        "/listings/4-Bedroom-terrace-duplex-apt.png"
      ),
      listing(
        "skyline-exclusive-city",
        "skyline-4-bedroom-fully-detached-duplex",
        "4-Bedroom Fully Detached Duplex",
        400,
        [price("Amount", 14_500_000)],
        "/listings/4-Bedroom-fully-detached.png"
      ),
      listing(
        "skyline-exclusive-city",
        "skyline-5-bedroom-fully-detached-duplex",
        "5-Bedroom Fully Detached Duplex",
        500,
        [price("Amount", 18_000_000)],
        "/listings/5-Bedroom-Fully-DetachedDuplex.jpg"
      ),
      listing(
        "skyline-exclusive-city",
        "skyline-1-and-2-bedroom-apartments",
        "1- and 2-Bedroom Apartments",
        700,
        [price("Amount", 36_000_000)],
        "/listings/1-and-2-bedroom-apartments.png"
      ),
    ],
    isPublished: true,
    verificationStatus: "verified",
  },
  {
    id: "smart-city-asokoro-extension",
    name: "Smart City Asokoro Extension",
    locationShown: "Behind NAF Valley Estate, Asokoro, Abuja",
    listings: [
      listing(
        "smart-city-asokoro-extension",
        "smart-city-3-bedroom-terrace-duplex-with-bq",
        "3-Bedroom Terrace Duplex with BQ",
        250,
        [
          price("Promotional amount shown", 8_500_000),
          price("Initial price", 18_000_000),
        ],
        "/listings/3-Bedroom-terrace-duplex-with-BQ-apt.jpg"
      ),
      listing(
        "smart-city-asokoro-extension",
        "smart-city-4-bedroom-fully-detached-duplex",
        "4-Bedroom Fully Detached Duplex",
        400,
        [
          price("Promotional amount shown", 13_500_000),
          price("Initial price", 20_000_000),
        ],
        "/listings/4-Bedroom-Fully-Detached-Duplex.jpg"
      ),
      listing(
        "smart-city-asokoro-extension",
        "smart-city-4-bedroom-fully-detached-duplex-with-bq",
        "4-Bedroom Fully Detached Duplex with BQ",
        500,
        [
          price("Promotional amount shown", 17_000_000),
          price("Initial price", 35_000_000),
        ],
        "/listings/4-Bedroom-Fully-Detached-Duplex-with-BQ.jpg"
      ),
    ],
    isPublished: true,
    verificationStatus: "verified",
  },
  {
    id: "paradise-valley-kuje-phase-2",
    name: "Paradise Valley Kuje Phase 2",
    locationShown: "City Centre, Kuje, Abuja; before Navy Barracks",
    listings: [
      listing(
        "paradise-valley-kuje-phase-2",
        "paradise-kuje-phase-2-2-bedroom-terrace-duplex",
        "2-Bedroom Terrace Duplex",
        180,
        [price("Amount shown on flyer", 950_000)],
        "/listings/4-Bedroom-Fully-Detached-Duplex-with-BQ.jpg"
      ),
      listing(
        "paradise-valley-kuje-phase-2",
        "paradise-kuje-phase-2-2-bedroom-fully-detached-bungalow",
        "2-Bedroom Fully Detached Bungalow",
        250,
        [price("Amount shown on flyer", 1_950_000)],
        "/listings/2-Bedroom-Fully-Detached-Bungalow.jpg"
      ),
      listing(
        "paradise-valley-kuje-phase-2",
        "paradise-kuje-phase-2-3-bedroom-fully-detached-bungalow-with-bq",
        "3-Bedroom Fully Detached Bungalow with BQ",
        500,
        [price("Amount shown on flyer", 4_450_000)],
        "/listings/3-Bedroom-Fully-Detached-Bungalow-with-BQ.jpg"
      ),
      listing(
        "paradise-valley-kuje-phase-2",
        "paradise-kuje-phase-2-4-5-bedroom-fully-detached-duplex-with-bq",
        "4/5-Bedroom Fully Detached Duplex with BQ",
        600,
        [price("Amount shown on flyer", 5_450_000)],
        "/listings/45-Bedroom-Fully-Detached-Duplex-with-BQ-4-5.jpg"
      ),
    ],
    isPublished: true,
    verificationStatus: "verified",
  },
  {
    id: "dreamlux-estate-zuba",
    name: "Dreamlux Estate Zuba",
    locationShown: "Zuba, Abuja; behind College of Education",
    listings: [
      listing(
        "dreamlux-estate-zuba",
        "dreamlux-4-bedroom-terrace-duplex",
        "4-Bedroom Terrace Duplex",
        250,
        [price("Amount shown on flyer", 2_000_000)],
        "/listings/4-Bedroom-Terrace-Duplex.jpg"
      ),
      listing(
        "dreamlux-estate-zuba",
        "dreamlux-4-bedroom-fully-detached-bungalow",
        "4-Bedroom Fully Detached Bungalow",
        500,
        [price("Amount shown on flyer", 5_000_000)],
        "/listings/4-Bedroom-Fully-Detached-Bungalow.jpg"
      ),
      listing(
        "dreamlux-estate-zuba",
        "dreamlux-4-5-bedroom-fully-detached-duplex-with-bq",
        "4/5-Bedroom Fully Detached Duplex with BQ",
        600,
        [price("Amount shown on flyer", 7_000_000)],
        "/listings/45-Bedroom-Fully-Detached-Duplex-with-BQ.jpg"
      ),
    ],
    isPublished: true,
    verificationStatus: "verified",
  },
  {
    id: "royal-haven-estate",
    name: "Royal Haven Estate",
    locationShown: "Kurudu, Abuja; before Army Estate, Phase 5",
    listings: [
      listing(
        "royal-haven-estate",
        "royal-haven-3-bedroom-terrace-duplex",
        "3-Bedroom Terrace Duplex",
        180,
        [price("Amount shown on flyer", 1_500_000)],
        "/listings/3-Bedroom-Terrace-Duplex.jpg"
      ),
      listing(
        "royal-haven-estate",
        "royal-haven-3-bedroom-semi-detached-bungalow",
        "3-Bedroom Semi-Detached Bungalow",
        350,
        [price("Amount shown on flyer", 3_300_000)],
        "/listings/3-Bedroo- Semi-Detached-Bungalow.jpg"
      ),
      listing(
        "royal-haven-estate",
        "royal-haven-4-bedroom-fully-detached-bungalow-penthouse",
        "4-Bedroom Fully Detached Bungalow Penthouse",
        500,
        [price("Amount shown on flyer", 6_000_000)],
        "/listings/4-Bedroom-Fully-Detached-Bungalow-Penthouse.jpg"
      ),
      listing(
        "royal-haven-estate",
        "royal-haven-4-5-bedroom-fully-detached-duplex-with-bq",
        "4/5-Bedroom Fully Detached Duplex with BQ",
        600,
        [price("Amount shown on flyer", 7_000_000)],
        "/listings/45-Bedroom-Fully-Detached-Duplex-with-BQ-apt.jpg"
      ),
    ],
    isPublished: true,
    verificationStatus: "verified",
  },
] satisfies EstateWithListings[];
