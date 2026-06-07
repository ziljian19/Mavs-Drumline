import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { EventsPreview } from "@/components/sections/events-preview";
import { BlogPreview } from "@/components/sections/blog-preview";
import { CtaSection } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <EventsPreview />
      <BlogPreview />
      <CtaSection />
    </>
  );
}
