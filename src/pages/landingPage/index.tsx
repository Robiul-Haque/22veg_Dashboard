import React, { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Navbar from "../../components/landingPage/Navbar";
import SeoHead from "../../components/ui/SeoHead";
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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Is my company data secure?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we take security very seriously. All sensitive company and billing information is encrypted end-to-end with enterprise-grade SSL and stored securely in accordance with strict data protection compliance protocols.",
        },
      },
      {
        "@type": "Question",
        "name": "How can I change my delivery address?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can easily update your primary and secondary delivery addresses anytime by navigating to Settings > Company Details or by selecting an alternate delivery location directly at checkout before placing an order.",
        },
      },
      {
        "@type": "Question",
        "name": "How do I contact customer support?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our dedicated customer support team is available via in-app live chat, email at support@22veg.co.uk, or through the Help & Support tab in your account dashboard. We respond swiftly during standard business hours.",
        },
      },
      {
        "@type": "Question",
        "name": "Can I schedule my deliveries in advance?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, you can schedule recurring orders or specify precise future delivery dates and time windows during order creation to help plan kitchen operations with confidence.",
        },
      },
    ],
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAFAFA] overflow-x-clip">
      <SeoHead
        title="Veneta 22Veg | Smart Fresh Produce Procurement for Hospitality & Suppliers"
        description="Veneta 22Veg connects premium hospitality venues with vetted wholesale fresh produce suppliers across the UK. Streamline orders, compare live prices, manage invoices, and eliminate procurement headaches."
        canonicalUrl="https://22veg.co.uk/"
        schema={faqSchema}
      />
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
