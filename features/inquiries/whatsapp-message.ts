export type InquiryType =
  | "general"
  | "property"
  | "inspection"
  | "investment"
  | "management";

export interface InquiryDraft {
  inquiryType: InquiryType;
  fullName: string;
  phone: string;
  email: string;
  message: string;
  preferredDate: string;
  preferredTime: string;
}

const inquiryTypeLabels: Record<InquiryType, string> = {
  general: "General inquiry",
  property: "Property inquiry",
  inspection: "Physical inspection",
  investment: "Investment consultation",
  management: "Property management",
};

/** Builds the plain-text WhatsApp handoff message for a contact inquiry. */
export function buildInquiryWhatsAppMessage(
  companyName: string,
  draft: InquiryDraft,
) {
  const contactLines = [
    `Name: ${draft.fullName}`,
    `Phone: ${draft.phone}`,
    ...(draft.email ? [`Email: ${draft.email}`] : []),
  ];
  const detailLine = draft.message ? `Details: ${draft.message}` : "";

  switch (draft.inquiryType) {
    case "general":
      return [
        `Hello ${companyName}, my name is ${draft.fullName}. ${draft.message}`,
        `Phone: ${draft.phone}`,
        ...(draft.email ? [`Email: ${draft.email}`] : []),
      ]
        .filter(Boolean)
        .join("\n");
    case "property":
      return [
        `Hello ${companyName}, I have a property inquiry.`,
        ...contactLines,
        detailLine,
      ]
        .filter(Boolean)
        .join("\n");
    case "inspection":
      return [
        `Hello ${companyName}, I would like to request a physical inspection.`,
        `Preferred date: ${draft.preferredDate}`,
        `Preferred time: ${draft.preferredTime}`,
        ...contactLines,
        detailLine,
      ]
        .filter(Boolean)
        .join("\n");
    case "investment":
      return [
        `Hello ${companyName}, I'd like to book an investment consultation.`,
        ...contactLines,
        `Details: ${draft.message}`,
      ].join("\n");
    case "management":
      return [
        `Hello ${companyName}, I'd like to enquire about property management services.`,
        ...contactLines,
        `Details: ${draft.message}`,
      ].join("\n");
    default: {
      const exhaustiveCheck: never = draft.inquiryType;
      return exhaustiveCheck;
    }
  }
}

export { inquiryTypeLabels };
