import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollToHash } from "@/components/ScrollToHash";
import { AiMatchSection } from "@/components/sections/AiMatchSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ProfileSection } from "@/components/sections/ProfileSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { QualitySection } from "@/components/sections/QualitySection";
import { SemanticSearchSection } from "@/components/sections/SemanticSearchSection";
import { SkillProjectMatrix } from "@/components/sections/SkillProjectMatrix";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TimelineSection } from "@/components/sections/TimelineSection";

export default function HomePage() {
  return (
    <>
      <ScrollToHash />
      <Header />
      <main>
        <HeroSection />
        <ProfileSection />
        <StatsSection />
        <SkillsSection />
        <ProjectsSection />
        <SkillProjectMatrix />
        <SemanticSearchSection />
        <AiMatchSection />
        <ProcessSection />
        <TimelineSection />
        <EducationSection />
        <QualitySection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
