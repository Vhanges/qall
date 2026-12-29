export type PartnerCategory = "cloud" | "communication" | "intelligence" | "identity";

export interface Partner {
  id: string;
  name: string;
  description: string;
  url: string;
  urlLabel: string;
  category: PartnerCategory;
  /** Short capability chips derived from the description (rendered by some variants). */
  chips?: string[];
}

export const PARTNER_CATEGORIES: {
  id: PartnerCategory;
  label: string;
  tagline: string;
}[] = [
  { id: "cloud", label: "Cloud & Storage", tagline: "Where your data lives" },
  { id: "communication", label: "Communication", tagline: "How you reach clients" },
  { id: "intelligence", label: "Intelligence", tagline: "What your calls teach you" },
  { id: "identity", label: "Identity & Verification", tagline: "Who your clients are" },
];

// Descriptions supplied and approved in NEWQALL-293. Final branding/logos to be
// confirmed with stakeholders before publishing — marks below are placeholders.
export const PARTNERS: Partner[] = [
  {
    id: "oci",
    name: "Oracle Cloud Infrastructure",
    description:
      "AI transcription of call recordings, plus secure storage for audio and documents.",
    url: "https://www.oracle.com/cloud/",
    urlLabel: "oracle.com/cloud",
    category: "cloud",
    chips: ["AI transcription", "Object storage", "Call audio archive"],
  },
  {
    id: "aws",
    name: "Amazon Web Services",
    description:
      "Secure S3 storage for lead documents and encrypted database backups.",
    url: "https://aws.amazon.com/",
    urlLabel: "aws.amazon.com",
    category: "cloud",
  },
  {
    id: "microsoft",
    name: "Microsoft",
    description:
      "Entra ID sign-in and secure outbound email via Microsoft Graph.",
    url: "https://www.microsoft.com/",
    urlLabel: "microsoft.com",
    category: "identity",
  },
  {
    id: "meta",
    name: "Meta",
    description:
      "WhatsApp Business messaging with leads and customers, inside the platform.",
    url: "https://business.whatsapp.com/",
    urlLabel: "business.whatsapp.com",
    category: "communication",
  },
  {
    id: "clicksend",
    name: "ClickSend",
    description:
      "Business SMS for notifications and OTP verification.",
    url: "https://www.clicksend.com/",
    urlLabel: "clicksend.com",
    category: "communication",
  },
  {
    id: "assemblyai",
    name: "AssemblyAI",
    description:
      "Speech-to-text and AI analysis for automated call quality scoring.",
    url: "https://www.assemblyai.com/",
    urlLabel: "assemblyai.com",
    category: "intelligence",
  },
  {
    id: "postcoder",
    name: "Postcoder",
    description:
      "UK address lookup and bank account verification.",
    url: "https://postcoder.com/",
    urlLabel: "postcoder.com",
    category: "identity",
  },
];

export const PARTNERS_BY_CATEGORY = (category: PartnerCategory): Partner[] =>
  PARTNERS.filter((p) => p.category === category);
