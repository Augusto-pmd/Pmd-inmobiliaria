import Hero from "@/components/home/Hero";
import ServicePillars from "@/components/home/ServicePillars";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import Stats from "@/components/home/Stats";
import CtaValuation from "@/components/home/CtaValuation";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicePillars />
      <FeaturedProperties />
      <Stats />
      <CtaValuation />
    </>
  );
}
