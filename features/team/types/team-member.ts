export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  position: string;
  photo: {
    src: string;
    alt: string;
  };
  bio: string;
  background?: string;
  expertise: string[];
  social?: {
    platform: "linkedin" | "x" | "instagram" | "facebook";
    url: string;
  }[];
  email?: string;
  phone?: string;
  featured: boolean;
  order: number;
  isDemo: boolean;
}
