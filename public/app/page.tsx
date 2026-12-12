import BenefitsStrip from "@/components/car-wash/BenefitsStrip";
import DashboardSection from "@/components/car-wash/DashboardSection";
import DownloadSection from "@/components/car-wash/DownloadSection";
import FeaturesSection from "@/components/car-wash/FeaturesSection";
import HeroSection from "@/components/car-wash/HeroSection";
import HowItWorksSection from "@/components/car-wash/HowItWorksSection";
import PricingSection from "@/components/car-wash/PricingSection";
import PromiseSection from "@/components/car-wash/PromiseSection";
import ServicesSection from "@/components/car-wash/ServicesSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BenefitsStrip />
      <FeaturesSection />
      <DashboardSection />
      <HowItWorksSection />
      <ServicesSection />
      <PricingSection />
      <PromiseSection />
      <DownloadSection />
    </>
  );
}
