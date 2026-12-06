export interface ContactValue {
  value: string;
  isPlaceholder: boolean;
}

export const PLACEHOLDER: { phone: ContactValue } = {
  phone: {
    value: "+234 XXX XXX XXXX",
    isPlaceholder: true,
  },
};

export const site = {
  name: "Shepherd View Properties Nig. Ltd.",
  shortName: "Shepherd View Properties",
  contact: {
    whatsapp: {
      value: "+2348161424429",
      isPlaceholder: false,
    },
  },
} as const;
