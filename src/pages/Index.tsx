import React from 'react';
import { LanguageProvider } from '@/context/LanguageContext';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ActionsSection from '@/components/ActionsSection';
import DonorsSection from '@/components/DonorsSection';
import DonationSection from '@/components/DonationSection';
import NewsSection from '@/components/NewsSection';
import CharityWorksSection from '@/components/CharityWorksSection';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import WhatsAppButton from '@/components/WhatsAppButton';

const Index: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <DisclaimerBanner />
        <Navigation />
        <HeroSection />
        <AboutSection />
        <ActionsSection />
        <DonorsSection />
        <DonationSection />
        <NewsSection />
        <CharityWorksSection />
        <FAQSection />
        <ContactSection />
        <Footer />
        <ChatBot />
        <WhatsAppButton />
      </div>
    </LanguageProvider>
  );
};

export default Index;