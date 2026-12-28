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
      "Cloud platform providing AI-powered speech transcription of call recordings and secure object storage for call audio and documents.",
    url: "https://www.oracle.com/cloud/",
    urlLabel: "oracle.com/cloud",
    category: "cloud",
    chips: ["AI transcription", "Object storage", "Call audio archive"],
  },
  {
    id: "aws",
    name: "Amazon Web Services",
    description:
      "Cloud storage (Amazon S3) used for lead document uploads and encrypted database backups.",
    url: "https://aws.amazon.com/",
    urlLabel: "aws.amazon.com",
    category: "cloud",
  },
  {
    id: "microsoft",
    name: "Microsoft",
    description:
      "Microsoft Entra ID (Azure AD) OAuth authentication with Microsoft Graph API for secure outbound email delivery.",
    url: "https://www.microsoft.com/",
    urlLabel: "microsoft.com",
    category: "identity",
  },
  {
    id: "meta",
    name: "Meta",
    description:
      "WhatsApp Business Platform (Cloud API) enabling advisers to message leads and customers directly within the platform.",
    url: "https://business.whatsapp.com/",
    urlLabel: "business.whatsapp.com",
    category: "communication",
  },
  {
    id: "clicksend",
    name: "ClickSend",
    description:
      "Business SMS gateway for sending text messages, notifications, and OTP verification codes.",
    url: "https://www.clicksend.com/",
    urlLabel: "clicksend.com",
    category: "communication",
  },
  {
    id: "assemblyai",
    name: "AssemblyAI",
    description:
      "AI speech-to-text transcription and LLM-powered question-answer analysis for automated call quality assessment.",
    url: "https://www.assemblyai.com/",
    urlLabel: "assemblyai.com",
    category: "intelligence",
  },
  {
    id: "postcoder",
    name: "Postcoder",
    description:
      "UK address lookup and bank account verification service by Allies Computing.",
    url: "https://postcoder.com/",
    urlLabel: "postcoder.com",
    category: "identity",
  },
];

export const PARTNERS_BY_CATEGORY = (category: PartnerCategory): Partner[] =>
  PARTNERS.filter((p) => p.category === category);
