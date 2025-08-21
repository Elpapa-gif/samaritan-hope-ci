import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CustomButton } from '@/components/ui/custom-button';
import { Award, Gift, Users, Shield, ArrowRight } from 'lucide-react';

const DonorsSection: React.FC = () => {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Award,
      title: 'Certificat de Reconnaissance',
      description: 'Recevez un certificat officiel attestant de votre contribution humanitaire'
    },
    {
      icon: Gift,
      title: 'Reçus Fiscaux',
      description: 'Bénéficiez de reçus pour vos déclarations fiscales et avantages'
    },
    {
      icon: Users,
      title: 'Communauté Exclusive',
      description: 'Rejoignez notre communauté de donateurs engagés pour un impact plus grand'
    },
    {
      icon: Shield,
      title: 'Transparence Totale',
      description: 'Suivez l\'utilisation de vos dons et l\'impact de vos contributions'
    }
  ];

  return (
    <section id="donors" className="py-20 bg-gradient-to-br from-secondary to-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            {t('nav.donors')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nos donateurs sont au cœur de notre mission. Découvrez les avantages et la reconnaissance que nous offrons à ceux qui nous soutiennent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-2xl p-8 shadow-gentle hover:shadow-hope transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-hope rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Premium Donor Tiers */}
        <div className="bg-card rounded-3xl p-8 shadow-warm">
          <h3 className="text-3xl font-bold text-foreground text-center mb-8">
            Niveaux de Donateurs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 rounded-xl border-2 border-primary/20 hover:border-primary/40 transition-colors">
              <div className="w-12 h-12 bg-gradient-sky rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">🌟</span>
              </div>
              <h4 className="text-xl font-bold text-foreground mb-2">Bienfaiteur</h4>
              <p className="text-muted-foreground text-sm">À partir de 10 000 FCFA</p>
            </div>
            <div className="text-center p-6 rounded-xl border-2 border-hope/20 hover:border-hope/40 transition-colors">
              <div className="w-12 h-12 bg-gradient-hope rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">💎</span>
              </div>
              <h4 className="text-xl font-bold text-foreground mb-2">Mécène</h4>
              <p className="text-muted-foreground text-sm">À partir de 50 000 FCFA</p>
            </div>
            <div className="text-center p-6 rounded-xl border-2 border-warmth/20 hover:border-warmth/40 transition-colors">
              <div className="w-12 h-12 bg-gradient-warm rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">👑</span>
              </div>
              <h4 className="text-xl font-bold text-foreground mb-2">Ambassadeur</h4>
              <p className="text-muted-foreground text-sm">À partir de 100 000 FCFA</p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <CustomButton variant="donate" size="xl" className="group">
            Accéder à mon Espace Donateur
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </CustomButton>
        </div>
      </div>
    </section>
  );
};

export default DonorsSection;