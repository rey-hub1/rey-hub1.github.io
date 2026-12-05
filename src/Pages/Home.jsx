import HeroSection from "../Components/sections/HeroSection";
import ExperienceSection from "../Components/sections/ExperienceSection";
import ProjectsSection from "../Components/sections/ProjectsSection";
import ContactSection from "../Components/sections/ContactSection";
import CertificateSection from "../Components/sections/CertificateSection";
import ScrollProgress from "../Components/ScrollProgress";

function Home() {
  return (
    <div className="text-ink relative min-w-[100vw]">
      <ScrollProgress />
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <CertificateSection />
      <ContactSection />
    </div>
  );
}

export default Home;
