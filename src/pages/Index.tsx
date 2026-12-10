import { Header } from "@/components/Header";
import { CinematicHero } from "@/components/CinematicHero";
import { ServicesSection } from "@/components/ServicesSection";
import { MechanicsSection } from "@/components/MechanicsSection";
import { PartsSection } from "@/components/PartsSection";
import { GaragemSection } from "@/components/GaragemSection";
import { MuseuSection } from "@/components/MuseuSection";
import { MascotGuide } from "@/components/MascotGuide";
import { ModoCuiaba } from "@/components/ModoCuiaba";
import { AboutSection } from "@/components/AboutSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <CinematicHero />
        <ServicesSection />
        <MechanicsSection />
        <PartsSection />
        <GaragemSection />
        <AboutSection />
        <MuseuSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <ModoCuiaba />
      <MascotGuide />
    </div>
  );
};

export default Index;
