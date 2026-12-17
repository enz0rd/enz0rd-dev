import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { FeaturedSection } from "@/components/sections/featured-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { EducationSection } from "@/components/sections/education-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { SkillsSection } from "@/components/sections/skills-section";

export default function Home() {
  return (
    <div className="site-shell flex min-h-full flex-1 flex-col">
      <Header />
      <main className="page-main">
        <HeroSection />
        <FeaturedSection />
        <ProjectsSection />
        <div className="resume-grid page-gutter">
          <ExperienceSection />
          <EducationSection />
        </div>
        <div className="finishing-grid page-gutter">
          <CertificationsSection />
          <SkillsSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
