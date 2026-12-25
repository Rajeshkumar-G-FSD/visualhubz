import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ChatAssistant } from './components/ChatAssistant';
import { AdvantagesAndProcess } from './components/AdvantagesAndProcess';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FeatureBanners } from './components/FeatureBanners';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AdminErrorBoundary } from './components/admin/AdminErrorBoundary';
import { initAnalytics } from './lib/firebase';

// Admin code (incl. Firebase Auth) downloads only when the portal is opened.
const AdminPortal = lazy(() => import('./components/admin/AdminPortal'));

const TRACKED_SECTIONS = [
  'home',
  'about',
  'services',
  'portfolio',
  'pricing',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedService, setSelectedService] = useState('Graphic Design');
  const [selectedBudget, setSelectedBudget] = useState('9999');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [adminOpen, setAdminOpen] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#admin',
  );

  const openAdmin = useCallback(() => setAdminOpen(true), []);
  const closeAdmin = useCallback(() => {
    setAdminOpen(false);
    if (window.location.hash === '#admin') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  // Visiting yoursite.com/#admin also opens the portal.
  useEffect(() => {
    const onHash = () => window.location.hash === '#admin' && setAdminOpen(true);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 360);

      const scrollOffset = window.scrollY + 140;
      for (let i = TRACKED_SECTIONS.length - 1; i >= 0; i -= 1) {
        const id = TRACKED_SECTIONS[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollOffset) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceFormValue: string) => {
      setSelectedService(serviceFormValue);
      scrollToContact();
    },
    [scrollToContact],
  );

  const handleSelectPlan = useCallback(
    (budgetValue: string) => {
      setSelectedService('Website Design');
      setSelectedBudget(budgetValue);
      scrollToContact();
    },
    [scrollToContact],
  );

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-surface text-on-surface">
      <SiteHeader activeSection={activeSection} onAdminClick={openAdmin} />
      <main className="flex-1">
        <HeroSection />
        <FeatureBanners />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <AdvantagesAndProcess />
        <PortfolioSection onStartSimilarProject={handleSelectService} />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection
          selectedService={selectedService}
          selectedBudget={selectedBudget}
          onServiceChange={setSelectedService}
          onBudgetChange={setSelectedBudget}
        />
      </main>
      <SiteFooter showBackToTop={showBackToTop} onAdminClick={openAdmin} />
      <ChatAssistant />
      {adminOpen && (
        <AdminErrorBoundary onClose={closeAdmin}>
          <Suspense fallback={<div className="fixed inset-0 z-[200] bg-surface" />}>
            <AdminPortal onClose={closeAdmin} />
          </Suspense>
        </AdminErrorBoundary>
      )}
    </div>
  );
}
