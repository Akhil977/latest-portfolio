import Hero from "@/components/Hero";
import MagicCursor from "@/components/ui/MagicCursor";
import TechMarquee from "@/components/TechMarquee";
import FeaturedProjects from "@/components/FeaturedProjects";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-neon-blue selection:text-black">
      <MagicCursor />

      {/* Hero Section */}
      <Hero />

      {/* Tech Stack Marquee */}
      <TechMarquee />

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* Experience & Education Timeline */}
      <ExperienceTimeline />

      {/* Contact & Footer */}
      <ContactFooter />
    </main>
  );
}
