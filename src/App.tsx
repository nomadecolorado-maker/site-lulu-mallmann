/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AboutSection } from './components/AboutSection';
import { BreedersSection } from './components/BreedersSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PuppiesSection } from './components/PuppiesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppModal } from './components/WhatsAppModal';
import { getWhatsAppUrl } from './data/kennelData';

export default function App() {
  const [reserveModal, setReserveModal] = useState<{
    isOpen: boolean;
    sex?: 'macho' | 'femea';
  }>({ isOpen: false });
  const [showFloatingWhatsApp, setShowFloatingWhatsApp] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById('hero-whatsapp-cta');
    if (!heroCta || typeof IntersectionObserver === 'undefined') {
      const handleScroll = () => setShowFloatingWhatsApp(window.scrollY > 360);
      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowFloatingWhatsApp(!entry.isIntersecting && window.scrollY > 100);
      },
      { threshold: 0.1 }
    );

    observer.observe(heroCta);
    return () => observer.disconnect();
  }, []);

  const handleOpenReserve = (sex?: 'macho' | 'femea') => {
    setReserveModal({ isOpen: true, sex });
  };

  const floatingWhatsAppButton = (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Atendimento pelo WhatsApp - Canil S. Mallmann"
      aria-hidden={!showFloatingWhatsApp}
      tabIndex={showFloatingWhatsApp ? 0 : -1}
      className={`fixed bottom-[20px] right-[20px] z-[99999] max-w-[calc(100vw-40px)] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 sm:px-6 sm:py-3.5 rounded-full bg-[#1EA85B] hover:bg-[#17914D] active:scale-[0.98] text-white font-display font-bold text-[15px] sm:text-base shadow-[0_12px_30px_rgba(30,168,91,0.42)] transition-all duration-300 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1EA85B] ${
        showFloatingWhatsApp
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
      <span>Atendimento pelo WhatsApp</span>
    </a>
  );

  return (
    <>
      <div className="min-h-screen flex flex-col bg-white text-[#4A2C1A]">
        <Navbar onOpenReserve={handleOpenReserve} />

        <main className="flex-1">
          <HeroSection onOpenReserve={handleOpenReserve} />
          <PuppiesSection onOpenReserve={handleOpenReserve} />
          <BreedersSection />
          <AboutSection onOpenReserve={handleOpenReserve} />
          <TestimonialsSection onOpenReserve={handleOpenReserve} />
          <FaqSection onOpenReserve={handleOpenReserve} />
        </main>

        <Footer onOpenReserve={handleOpenReserve} />
      </div>

      {typeof document !== 'undefined' &&
        createPortal(floatingWhatsAppButton, document.body)}

      {typeof document !== 'undefined' &&
        createPortal(
          <WhatsAppModal
            isOpen={reserveModal.isOpen}
            initialSex={reserveModal.sex}
            onClose={() => setReserveModal({ isOpen: false })}
          />,
          document.body
        )}
    </>
  );
}
