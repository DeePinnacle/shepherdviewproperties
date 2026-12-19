export interface AboutStatistic {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  verified: boolean;
}

interface AboutContent {
  eyebrow: string;
  heading: string;
  introduction: string;
  architectureImage: {
    src: string;
    alt: string;
    label: string;
  };
  statistics: AboutStatistic[];
}

export const aboutContent: AboutContent = {
  eyebrow: "ABOUT US",
  heading: "Explore property opportunities across Abuja.",
  introduction:
    "Shepherd View Properties Nig. Ltd. presents residential, commercial and land opportunities across Abuja. Explore property information on this site and contact the company to discuss your next step.",
  architectureImage: {
    src: "/hero-image-3.png",
    alt: "Illustrative residential architecture, not a verified Shepherd View Properties development.",
    label: "Illustrative architecture",
  },
  statistics: [],
};

export const missionVisionContent = {
  eyebrow: "OUR PURPOSE",
  heading: "Our mission & vision",
  placeholder: "Content to be supplied",
  items: [
    { id: "mission", title: "Our mission", description: null },
    { id: "vision", title: "Our vision", description: null },
  ],
} as const;
