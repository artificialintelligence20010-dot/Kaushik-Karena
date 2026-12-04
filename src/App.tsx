import { useCallback, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { CoreServicesSection } from './components/CoreServicesSection';
import { SpecializedServicesSection } from './components/SpecializedServicesSection';
import { TechnologySection } from './components/TechnologySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { useScrollTelemetry } from './hooks/useMotionEngine';

export default function App() {
  const sectionIds = useMemo(
    () => ['hero', 'why-kbk', 'core-services', 'specialized', 'technology', 'contact'],
    []
  );

  const { progress, isScrolled, activeSection } = useScrollTelemetry(sectionIds);
  const [selectedService, setSelectedService] = useState('');

  const handleBookConsultation = useCallback((presetService?: string) => {
    if (presetService) {
      setSelectedService(presetService);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('kbk-name');
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({ preventScroll: true });
      }
    }, 520);
  }, []);

  return (
    <div className="min-h-screen bg-[#0F1012] text-[#ECE8DF]">
      <Navbar
        scrollProgress={progress}
        isScrolled={isScrolled}
        activeSection={activeSection}
        onBookConsultation={handleBookConsultation}
      />

      <main>
        <HeroSection onBookConsultation={handleBookConsultation} />
        <WhyChooseSection />
        <CoreServicesSection onSelectServiceForInquiry={handleBookConsultation} />
        <SpecializedServicesSection onSelectServiceForInquiry={handleBookConsultation} />
        <TechnologySection onSelectServiceForInquiry={handleBookConsultation} />
        <ContactSection
          selectedService={selectedService}
          onClearSelectedService={() => setSelectedService('')}
        />
      </main>

      <Footer />
    </div>
  );
}
