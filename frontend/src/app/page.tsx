
import HeroSection, { HeroSlide } from "@/components/sections/HeroSection";
import OurTeam from "@/components/sections/OurTeam";
import ClientTestimonials from "@/components/sections/ClientTestimonials";

export default function Home() {
  // Empty slides array will make HeroSection use default translations
  const heroSlides: HeroSlide[] = [];
  
  return (
    <div>
      <HeroSection slides={heroSlides} />
      <OurTeam teamMembers={[]} />
      <ClientTestimonials testimonials={[]} />
    </div>
  );
}
