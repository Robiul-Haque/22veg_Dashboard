import React, { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Navbar from "../../components/landingPage/Navbar";
import HeroSection from "../../components/landingPage/HeroSection";
import AudienceSection from "../../components/landingPage/AudienceSection";
import OfferBanner from "../../components/landingPage/OfferBanner";
import HowItWorks from "../../components/landingPage/HowItWorks";
import FeaturesSection from "../../components/landingPage/FeaturesSection";
import FaqSection from "../../components/landingPage/FaqSection";
import ContactSection from "../../components/landingPage/ContactSection";
import Footer from "../../components/landingPage/Footer";
import ScrollToTop from "../../components/landingPage/ScrollToTop";

/**
 * LandingPage Page Component
 * Main public marketing landing page for 22Veg.
 * Coordinates smooth momentum inertia scrolling with Lenis and lazy section rendering.
 */
const LandingPage: React.FC = () => {
  useEffect(() => {
    // Ultra-smooth momentum inertia scrolling
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.6,
    });

    // Expose lenis instance globally for smooth programmatic anchor scroll
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    window.dispatchEvent(new CustomEvent("lenis:ready", { detail: lenis }));

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAFAFA] overflow-x-clip">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <HeroSection />
        <AudienceSection />
        <HowItWorks />
        <FeaturesSection />
        <OfferBanner />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default LandingPage;
