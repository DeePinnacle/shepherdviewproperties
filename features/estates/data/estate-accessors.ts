import { estates } from "@/data/estates";

export async function getHomepageEstates() {
  return estates;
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
