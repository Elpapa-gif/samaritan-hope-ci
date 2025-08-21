import React from 'react';
import { LanguageProvider } from '@/context/LanguageContext';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ActionsSection from '@/components/ActionsSection';
import Footer from '@/components/Footer';

const Index: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Navigation />
        <HeroSection />
        <AboutSection />
        <ActionsSection />
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default Index;