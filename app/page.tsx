import HomeHero from "@/components/sections/home-hero";
import EstateProperties from "@/components/sections/estate-properties";
import AboutExperience from "@/components/sections/about-experience";
import MissionVision from "@/components/sections/mission-vision";
import WhyChooseUs from "@/components/sections/why-choose-us";
import MeetTheTeam from "@/components/sections/meet-the-team";
import ExploreEstates from "@/components/sections/explore-estates";
import HomepageCta from "@/components/sections/homepage-cta";
import {
  getHomepageEstateCards,
  getHomepageEstates,
} from "@/features/estates/data/estate-accessors";
import { getFeaturedTeamMembers } from "@/features/team/data/team-accessors";
import ProjectPortfolio from "@/components/sections/project-portfolio";

export default async function Home() {
  const [estates, estateCards, teamMembers] = await Promise.all([
    getHomepageEstates(),
    getHomepageEstateCards(),
    getFeaturedTeamMembers(),
  ]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <main id="main-content">
        <HomeHero />
        <ExploreEstates estates={estateCards} />
        <EstateProperties estates={estates} />
        <ProjectPortfolio estates={estateCards} />
        <AboutExperience headingLevel="h2" />
        <MissionVision />
        <WhyChooseUs />
        <MeetTheTeam members={teamMembers} />
        <HomepageCta />
      </main>
    </>
  );
}
