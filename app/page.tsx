import HomeHero from "@/components/sections/home-hero";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <main id="main-content">
        <HomeHero />
      </main>
    </>
  );
}
