import CustomCursor from './components/CustomCursor';
import MeshGradientBg from './components/MeshGradientBg';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import BigTextReveal from './components/BigTextReveal';
import WhyMeSection from './components/WhyMeSection';
import EncryptedQuoteSection from './components/EncryptedQuoteSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import SectionDivider from './components/SectionDivider';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen noise">
      <MeshGradientBg />
      <CustomCursor />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <MarqueeSection />
        <SectionDivider />
        <AboutSection />
        <SectionDivider color="from-accent to-mint" />
        <SkillsSection />
        <BigTextReveal />
        <WhyMeSection />
        <EncryptedQuoteSection />
        <SectionDivider color="from-rose to-coral" />
        <ProjectsSection />
        <SectionDivider color="from-primary to-accent" />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
