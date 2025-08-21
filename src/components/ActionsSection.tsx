import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CustomButton } from '@/components/ui/custom-button';
import { BookOpen, Heart, Users, Shield, ArrowRight } from 'lucide-react';
import educationImage from '@/assets/education-image.jpg';
import healthImage from '@/assets/health-image.jpg';
import supportImage from '@/assets/support-image.jpg';

const ActionsSection: React.FC = () => {
  const { t } = useLanguage();

  const actions = [
    {
      icon: BookOpen,
      title: t('actions.education.title'),
      description: t('actions.education.desc'),
      image: educationImage,
      color: 'hope'
    },
    {
      icon: Heart,
      title: t('actions.health.title'),
      description: t('actions.health.desc'),
      image: healthImage,
      color: 'warm'
    },
    {
      icon: Users,
      title: t('actions.support.title'),
      description: t('actions.support.desc'),
      image: supportImage,
      color: 'sky'
    },
    {
      icon: Shield,
      title: t('actions.protection.title'),
      description: t('actions.protection.desc'),
      image: educationImage, // Reusing image for demo
      color: 'hope'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'hope':
        return 'from-hope to-hope-light text-hope-foreground';
      case 'warm':
        return 'from-warmth to-warmth-light text-warmth-foreground';
      case 'sky':
        return 'from-primary to-primary-light text-primary-foreground';
      default:
        return 'from-primary to-primary-light text-primary-foreground';
    }
  };

  return (
    <section id="actions" className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            {t('actions.title')}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Découvrez comment nous transformons des vies à travers nos programmes humanitaires dédiés aux enfants et aux mères de Côte d'Ivoire.
          </p>
        </div>

        {/* Actions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <div
                key={index}
                className="group bg-card rounded-2xl overflow-hidden shadow-gentle hover:shadow-warm transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={action.image} 
                    alt={action.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Icon Badge */}
                  <div className={`absolute top-4 right-4 w-12 h-12 bg-gradient-to-br ${getColorClasses(action.color)} rounded-full flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {action.description}
                  </p>
                  
                  <CustomButton 
                    variant="outline" 
                    size="sm"
                    className="group-hover:border-primary group-hover:text-primary transition-colors"
                  >
                    {t('learn.more')}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </CustomButton>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-hero rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">
            Rejoignez notre mission humanitaire
          </h3>
          <p className="text-xl mb-8 text-white/90">
            Votre soutien peut changer la vie d'un enfant ou d'une mère dans le besoin
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CustomButton 
              variant="warm" 
              size="lg"
              className="bg-white/20 hover:bg-white/30 border border-white/20"
            >
              <Heart className="w-5 h-5" />
              {t('donate.now')}
            </CustomButton>
            <CustomButton 
              variant="outline" 
              size="lg"
              className="border-white/20 text-white hover:bg-white/10"
            >
              {t('contact.us')}
            </CustomButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ActionsSection;