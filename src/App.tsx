import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessAndProof } from './components/ProcessAndProof';
import { CostEstimatorAndQuote } from './components/CostEstimatorAndQuote';
import { PhotoGallery } from './components/PhotoGallery';
import { CoverageFaqContact } from './components/CoverageFaqContact';
import { Footer } from './components/Footer';
import { ServiceItem } from './data/redbullData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleSelectServiceForQuote = (service: ServiceItem) => {
    setSelectedService(service);
    const quoteEl = document.getElementById('quote-form');
    quoteEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection onSelectServiceForQuote={handleSelectServiceForQuote} />
        <ProcessAndProof />
        <CostEstimatorAndQuote selectedService={selectedService} />
        <PhotoGallery />
        <CoverageFaqContact />
      </main>
      <Footer />
    </div>
  );
}
