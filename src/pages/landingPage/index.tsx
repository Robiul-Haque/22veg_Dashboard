import React from 'react';
import Navbar from '../../components/landingPage/Navbar';
import HeroSection from '../../components/landingPage/HeroSection';
import AudienceSection from '../../components/landingPage/AudienceSection';
import OfferBanner from '../../components/landingPage/OfferBanner';
import HowItWorks from '../../components/landingPage/HowItWorks';
import FeaturesSection from '../../components/landingPage/FeaturesSection';
import FaqSection from '../../components/landingPage/FaqSection';
import ContactSection from '../../components/landingPage/ContactSection';
import Footer from '../../components/landingPage/Footer';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen w-full flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <HeroSection />
        <AudienceSection />
        <OfferBanner />
        <HowItWorks />
        <FeaturesSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;