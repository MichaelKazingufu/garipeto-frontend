import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import PageHero from "@/components/PageHero";
import { firm } from "@/lib/firm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${firm.name} in Paris to request a consultation.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request a consultation"
        lede="Send a short outline of the matter. We reply within one business day to confirm availability and next steps."
      />
      <ContactSection compact />
    </>
  );
}
