import type { Metadata } from "next";
import AboutExperience from "@/components/sections/about-experience";
import MissionVision from "@/components/sections/mission-vision";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Shepherd View Properties Nig. Ltd. and explore residential, commercial and land opportunities across Abuja.",
};

export default function AboutPage() {
  return (
    <>
      <a className="skip-link" href="#about-main">
        Skip to main content
      </a>
      <main id="about-main">
        <AboutExperience />
        <MissionVision />
      </main>
    </>
  );
}
