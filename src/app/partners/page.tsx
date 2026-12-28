import type { Metadata } from "next";
import { BentoHero } from "@/components/sections/partners/BentoHero";
import { CTABanner } from "@/components/shared/CTABanner";

export const metadata: Metadata = {
  title: "Technology Partners",
  description:
    "Qall runs on the industry's best-of-breed platforms: Oracle Cloud, AWS, Microsoft, Meta, ClickSend, AssemblyAI, and Postcoder — enterprise cloud, messaging, AI transcription, and verification under one roof.",
};

export default function PartnersPage() {
  return (
    <>
      <BentoHero />

      <div className="mt-4 md:mt-8">
        <CTABanner
          title="See Every Partner Working Together"
          description="Book a personalized demo and watch Qall put these platforms to work for your brokerage."
          buttonText="Book a Demo"
          buttonHref="/contact#booking"
          variant="orange"
        />
      </div>
    </>
  );
}
