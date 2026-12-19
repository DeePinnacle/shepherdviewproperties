import { estates } from "@/data/estates";

export async function getHomepageEstates() {
  return estates;
}

export async function getHomepageEstateCards() {
  return estates.map((estate) => {
    const representativeListing = estate.listings[0];

    if (!representativeListing) {
      throw new Error(
        `Cannot build an estate card without a representative listing image: ${estate.id}`,
      );
    }

    return {
      id: estate.id,
      name: estate.name,
      locationShown: estate.locationShown,
      imageSrc: representativeListing.imageSrc,
    };
  });
}

export async function getEstatePropertyBySlug(slug: string) {
  for (const estate of estates) {
    const listing = estate.listings.find((item) => item.slug === slug);
    if (listing) {
      return { estate, listing };
    }
  }

  return null;
}

export async function getEstatePropertySlugs() {
  return estates.flatMap((estate) =>
    estate.listings.map((listing) => listing.slug),
  );
}
