import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProductsSection } from './components/ProductsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { IndustriesSection } from './components/IndustriesSection';
import { ProcessSection } from './components/ProcessSection';
import { QuoteSection, type QuotePrefill } from './components/QuoteSection';
import { Footer } from './components/Footer';
import { FloatingContact } from './components/FloatingContact';
import {
  DatasheetModal,
  LoadCalculatorModal,
  ServiceModal,
  WhatsAppModal,
} from './components/Modals';
import type {
  CapacityValue,
  GeneratorCategory,
  ServiceItem,
  ServiceValue,
} from './data/powerData';

const SECTION_IDS = ['top', 'about', 'services', 'products', 'industries', 'quote-form'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('top');
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | undefined>(
    undefined
  );
  const [selectedGenerator, setSelectedGenerator] =
    useState<GeneratorCategory | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'top';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToQuote = (prefill: Omit<QuotePrefill, 'timestamp'>) => {
    setQuotePrefill({
      ...prefill,
      timestamp: Date.now(),
    });
    const el = document.getElementById('quote-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCapacityQuote = (capacity: CapacityValue) => {
    scrollToQuote({ capacity, service: 'purchase' });
  };

  const handleSelectServiceQuote = (service: ServiceValue, note: string) => {
    scrollToQuote({ service, details: note });
  };

  const handleSelectIndustryQuote = (capacity: CapacityValue, note: string) => {
    scrollToQuote({ capacity, service: 'purchase', details: note });
  };

  const handleApplyCalculator = (capacity: CapacityValue, note: string) => {
    scrollToQuote({ capacity, service: 'purchase', details: note });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        activeSection={activeSection}
        onOpenWhatsApp={() => setWhatsAppOpen(true)}
        onSelectSection={(id) => setActiveSection(id)}
      />

      <main id="top" className="flex-1">
        <HeroSection onOpenCalculator={() => setCalculatorOpen(true)} />
        <AboutSection />
        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
        />
        <ProductsSection
          onSelectQuoteCapacity={handleSelectCapacityQuote}
          onViewSpecs={(gen) => setSelectedGenerator(gen)}
          onOpenCalculator={() => setCalculatorOpen(true)}
        />
        <WhyChooseUsSection />
        <IndustriesSection onSelectIndustryQuote={handleSelectIndustryQuote} />
        <ProcessSection />
        <QuoteSection prefill={quotePrefill} />
      </main>

      <Footer />
      <FloatingContact onOpenWhatsApp={() => setWhatsAppOpen(true)} />

      {/* Interactive Modals */}
      <DatasheetModal
        generator={selectedGenerator}
        onClose={() => setSelectedGenerator(null)}
        onRequestQuote={handleSelectCapacityQuote}
      />
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestService={handleSelectServiceQuote}
      />
      <LoadCalculatorModal
        isOpen={calculatorOpen}
        onClose={() => setCalculatorOpen(false)}
        onApplyRecommendation={handleApplyCalculator}
      />
      <WhatsAppModal
        isOpen={whatsAppOpen}
        onClose={() => setWhatsAppOpen(false)}
        onJumpToForm={(details) => scrollToQuote({ details })}
      />
    </div>
  );
}
