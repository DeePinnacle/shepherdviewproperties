import HomeHero from "@/components/sections/home-hero";
import EstateProperties from "@/components/sections/estate-properties";
import AboutExperience from "@/components/sections/about-experience";
import { getHomepageEstates } from "@/features/estates/data/estate-accessors";

export default async function Home() {
  const estates = await getHomepageEstates();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <main id="main-content">
        <HomeHero />
        <EstateProperties estates={estates} />
        <AboutExperience headingLevel="h2" />
      </main>
    </>
  );
}
