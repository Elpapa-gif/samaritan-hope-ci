import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CustomButton } from '@/components/ui/custom-button';
import { Phone, Mail, Clock, MapPin, Send } from 'lucide-react';

const ContactSection: React.FC = () => {
  const { t } = useLanguage();

  const contactInfo = [
    {
      icon: Phone,
      label: t('contact.phone'),
      value: '+225 0747638320',
      href: 'tel:+2250747638320'
    },
    {
      icon: Mail,
      label: t('contact.email'),
      value: 'adouakouataijonas01@gmail.com',
      href: 'mailto:adouakouataijonas01@gmail.com'
    },
    {
      icon: Clock,
      label: t('contact.hours'),
      value: t('contact.hours.value'),
      href: null
    },
    {
      icon: MapPin,
      label: 'Adresse',
      value: 'Daoukro, Côte d\'Ivoire',
      href: null
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-secondary to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            {t('nav.contact')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nous sommes là pour vous écouter. Contactez-nous pour toute question, suggestion ou pour rejoindre notre mission.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-foreground mb-8">
              Informations de Contact
            </h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                const content = (
                  <div className="flex items-center gap-4 p-6 bg-card rounded-xl shadow-gentle hover:shadow-hope transition-all duration-300 hover:-translate-y-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-hope rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">
                        {info.label}
                      </div>
                      <div className="text-lg font-medium text-foreground">
                        {info.value}
                      </div>
                    </div>
                  </div>
                );

                return info.href ? (
                  <a key={index} href={info.href} className="block group">
                    {content}
                  </a>
                ) : (
                  <div key={index}>{content}</div>
                );
              })}
            </div>

            {/* Map Placeholder */}
            <div className="bg-card rounded-xl p-6 shadow-gentle">
              <h4 className="text-xl font-bold text-foreground mb-4">
                Notre Localisation
              </h4>
              <div className="w-full h-64 bg-gradient-to-br from-primary/20 to-hope/20 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                  <p className="text-foreground font-medium">
                    Daoukro, Côte d'Ivoire
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Carte interactive bientôt disponible
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card rounded-2xl p-8 shadow-gentle">
            <h3 className="text-3xl font-bold text-foreground mb-8">
              Envoyez-nous un Message
            </h3>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full p-4 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                    placeholder="Votre prénom"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Nom *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full p-4 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                    placeholder="Votre nom"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  className="w-full p-4 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                  placeholder="votre.email@exemple.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  className="w-full p-4 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                  placeholder="+225 XX XX XX XX"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Sujet *
                </label>
                <select
                  required
                  className="w-full p-4 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="donation">Question sur les dons</option>
                  <option value="volunteer">Devenir bénévole</option>
                  <option value="partnership">Partenariat</option>
                  <option value="information">Demande d'information</option>
                  <option value="other">Autre</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message *
                </label>
                <textarea
                  required
                  rows={6}
                  className="w-full p-4 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-none"
                  placeholder="Décrivez votre demande ou votre message..."
                ></textarea>
              </div>

              <CustomButton variant="donate" size="lg" className="w-full group">
                <Send className="w-5 h-5" />
                Envoyer le Message
              </CustomButton>

              <p className="text-sm text-muted-foreground text-center">
                * Champs obligatoires - Nous vous répondrons dans les 24h
              </p>
            </form>
          </div>
        </div>

        {/* Volunteer Section */}
        <div className="mt-16 bg-gradient-to-br from-hope/10 to-warmth/10 rounded-3xl p-12 text-center">
          <h3 className="text-3xl font-bold text-foreground mb-6">
            Rejoignez Notre Équipe de Bénévoles
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Vous souhaitez contribuer activement à notre mission ? Devenez bénévole et participez directement à nos actions humanitaires.
          </p>
          <CustomButton variant="hope" size="xl">
            Devenir Bénévole
          </CustomButton>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;