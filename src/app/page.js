import HeroSection from "@/sections/home/HeroSection";
import FeaturedProperties from "@/sections/home/FeaturedProperties";
import TrustedAgents from "@/sections/home/TrustedAgents";
import PopularLocations from "@/sections/home/PopularLocations";
import WhyChooseUs from "@/sections/home/WhyChooseUs";
import TestimonialsSection from "@/sections/home/TestimonialsSection";
import Newsletter from "@/components/Newsletter";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProperties />
      <TrustedAgents />
      <PopularLocations />
      <WhyChooseUs />
      <TestimonialsSection />
      <Newsletter />
    </>
  );
}
