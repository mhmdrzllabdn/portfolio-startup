import React from "react";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import SelectedProjects from "@/components/sections/SelectedProjects";
import AboutSection from "@/components/sections/AboutSection";
import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import FaqSection from "@/components/sections/FaqSection";
import TechnologyStack from "@/components/sections/TechnologyStack";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-900 flex flex-col relative selection:bg-black selection:text-white">
      {/* Top Scroll Progress Indicator */}
      <ScrollProgress />

      {/* 1. Global Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 2. Hero Section */}
        <HeroSection />

        {/* 3. What I Like to Build (Focus Areas & Interactive Preview) */}
        <FeaturedProjects />

        {/* 4. Selected Projects (Real Project Showcase) */}
        <SelectedProjects />

        {/* 5. A Little About Me & How I Approach My Work */}
        <AboutSection />

        {/* 6. What I Can Help With (Services) */}
        <CapabilitiesSection />

        {/* 7. My Development Process (Workflow) */}
        <ProcessTimeline />

        {/* 8. Common Questions (FAQ) */}
        <FaqSection />

        {/* 9. Technologies I Use */}
        <TechnologyStack />

        {/* 10. Have an Idea? Let's Talk. (Contact) */}
        <ContactSection />
      </main>

      {/* 11. Footer */}
      <Footer />
    </div>
  );
}
