import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CustomButton } from '@/components/ui/custom-button';
import { Heart, ArrowRight } from 'lucide-react';
import heroImage from '@/assets/hero-image.jpg';

const HeroSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Children and mothers in Côte d'Ivoire"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center lg:text-left">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md rounded-full px-6 py-2 mb-8 animate-fade-in">
            <Heart className="w-4 h-4 text-warmth animate-float" />
            <span className="text-white text-sm font-medium">
              {t('about.mission')}
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in">
            {t('hero.title')}
          </h1>

          {/* Subtitle */}
          <p className="text-xl lg:text-2xl text-white/90 mb-10 leading-relaxed max-w-2xl animate-fade-in">
            {t('hero.subtitle')}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up">
            <CustomButton 
              variant="donate" 
              size="xl"
              className="group"
            >
              <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {t('hero.cta')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </CustomButton>
            
            <CustomButton 
              variant="outline" 
              size="xl"
              className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20"
            >
              {t('hero.learn')}
            </CustomButton>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 animate-fade-in">
            <div className="text-center lg:text-left">
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-white/80">Enfants aidés</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="text-3xl font-bold text-white mb-2">200+</div>
              <div className="text-white/80">Familles soutenues</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-white/80">Assistance disponible</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;