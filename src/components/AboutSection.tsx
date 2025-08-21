import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CustomButton } from '@/components/ui/custom-button';
import { Heart, Users, Globe, Award, ArrowRight } from 'lucide-react';

const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: Heart,
      title: 'Humanisme',
      description: 'Nous plaçons la dignité humaine au cœur de toutes nos actions'
    },
    {
      icon: Users,
      title: 'Solidarité',
      description: 'Ensemble, nous sommes plus forts pour aider ceux qui en ont besoin'
    },
    {
      icon: Globe,
      title: 'Inclusion',
      description: 'Nous accueillons tous sans distinction, avec respect et bienveillance'
    },
    {
      icon: Award,
      title: 'Résilience',
      description: 'Nous persévérons face aux défis pour transformer des vies'
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                {t('about.title')}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {t('about.description')}
              </p>
            </div>

            {/* Mission Box */}
            <div className="bg-gradient-to-br from-primary/10 to-hope/10 rounded-2xl p-8 border border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-hero rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  {t('about.mission')}
                </h3>
              </div>
              <p className="text-lg text-foreground font-medium">
                {t('about.mission.text')}
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-muted-foreground">
                <span className="font-medium">{t('contact.phone')}:</span>
                <span>+225 0747638320</span>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <span className="font-medium">{t('contact.email')}:</span>
                <span>adouakouataijonas01@gmail.com</span>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <span className="font-medium">{t('contact.hours')}:</span>
                <span>{t('contact.hours.value')}</span>
              </div>
            </div>

            <CustomButton variant="sky" size="lg" className="group">
              {t('contact.us')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </CustomButton>
          </div>

          {/* Values Grid */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-foreground text-center lg:text-left mb-8">
              Nos Valeurs
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={index}
                    className="bg-card rounded-xl p-6 shadow-gentle hover:shadow-hope transition-all duration-300 hover:-translate-y-1 group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-hope rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-lg font-bold text-foreground mb-2">
                      {value.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;