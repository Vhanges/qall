export type PartnerCategory = "cloud" | "communication" | "intelligence" | "identity";

export interface Partner {
  id: string;
  name: string;
  capability: string;
  description: string;
  url: string;
  urlLabel: string;
  category: PartnerCategory;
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
    capability: "Call archiving & transcription",
    description:
      "Automatic AI transcription for calls, with secure archiving of call audio and transcripts.",
    url: "https://www.oracle.com/cloud/",
    urlLabel: "oracle.com/cloud",
    category: "cloud",
  },
  {
    id: "aws",
    name: "Amazon Web Services",
    capability: "Document storage & backups",
    description:
      "Secure cloud storage for lead documents, backed by encrypted database backups.",
    url: "https://aws.amazon.com/",
    urlLabel: "aws.amazon.com",
    category: "cloud",
  },
  {
    id: "microsoft",
    name: "Microsoft",
    capability: "Secure sign-in & email",
    description:
      "Protected team access and secure outbound email, so your team can work with confidence.",
    url: "https://www.microsoft.com/",
    urlLabel: "microsoft.com",
    category: "identity",
  },
  {
    id: "meta",
    name: "Meta",
    capability: "In-platform messaging",
    description:
      "Message leads and customers on WhatsApp Business directly inside Qall, without switching apps or losing conversation history.",
    url: "https://business.whatsapp.com/",
    urlLabel: "business.whatsapp.com",
    category: "communication",
  },
  {
    id: "clicksend",
    name: "ClickSend",
    capability: "SMS & verification",
    description: "Reliable business SMS for client notifications and one-time passcode verification.",
    url: "https://www.clicksend.com/",
    urlLabel: "clicksend.com",
    category: "communication",
  },
  {
    id: "assemblyai",
    name: "AssemblyAI",
    capability: "Automated call QA",
    description:
      "Speech-to-text analysis that powers automated call quality scoring across your team.",
    url: "https://www.assemblyai.com/",
    urlLabel: "assemblyai.com",
    category: "intelligence",
  },
  {
    id: "postcoder",
    name: "Postcoder",
    capability: "UK data verification",
    description: "Instant UK address lookup and bank account verification to reduce manual entry errors.",
    url: "https://postcoder.com/",
    urlLabel: "postcoder.com",
    category: "identity",
  },
];

export const PARTNERS_BY_CATEGORY = (category: PartnerCategory): Partner[] =>
  PARTNERS.filter((p) => p.category === category);
