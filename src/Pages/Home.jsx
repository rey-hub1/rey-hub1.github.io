import HeroSection from "../Components/sections/HeroSection";
import AboutSection from "../Components/sections/AboutSection";
import ProjectsSection from "../Components/sections/ProjectsSection";
import ContactSection from "../Components/sections/ContactSection";
import ScrollProgress from "../Components/ScrollProgress";

function Home() {
  return (
    <div className="text-ink relative min-w-[100vw]">
      <ScrollProgress />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}

export default Home;
