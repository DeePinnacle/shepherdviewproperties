export interface ContactValue {
  value: string;
  isPlaceholder: boolean;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export const PLACEHOLDER: {
  phone: ContactValue;
  email: ContactValue;
  address: ContactValue;
} = {
  phone: {
    value: "+234 XXX XXX XXXX",
    isPlaceholder: true,
  },
  email: {
    value: "",
    isPlaceholder: true,
  },
  address: {
    value: "",
    isPlaceholder: true,
  },
};

export const site = {
  name: "Shepherd View Properties Nig. Ltd.",
  shortName: "Shepherd View Properties",
  tagline: "Where Dreams Find a Home",
  company: {
    rcNumber: "8939520",
  },
  contact: {
    phones: [PLACEHOLDER.phone],
    whatsapp: {
      value: "+2348161424429",
      isPlaceholder: false,
    },
    email: PLACEHOLDER.email,
  },
  office: {
    address: PLACEHOLDER.address,
    addressLines: [] as string[],
    city: "Abuja",
    state: "FCT",
  },
  socials: [] as SocialLink[],
} as const;
