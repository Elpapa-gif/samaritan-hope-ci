import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CustomButton } from '@/components/ui/custom-button';
import { Heart, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  const quickLinks = [
    { key: 'nav.home', href: '#home' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.actions', href: '#actions' },
    { key: 'nav.contact', href: '#contact' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' }
  ];

  return (
    <footer className="bg-foreground text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Organization Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">LE BON SAMARITAIN CI</h3>
                <p className="text-white/70 text-sm">Daoukro, Côte d'Ivoire</p>
              </div>
            </div>
            
            <p className="text-white/80 leading-relaxed max-w-md">
              {t('about.description')}
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-light" />
                <span className="text-white/90">+225 0747638320</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-light" />
                <span className="text-white/90">adouakouataijonas01@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary-light" />
                <span className="text-white/90">Daoukro, Côte d'Ivoire</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold">Liens Rapides</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Call to Action */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold">Agissez Maintenant</h4>
            <p className="text-white/70 text-sm leading-relaxed">
              Chaque don compte. Aidez-nous à transformer des vies aujourd'hui.
            </p>
            
            <CustomButton 
              variant="hope" 
              size="lg" 
              className="w-full"
            >
              <Heart className="w-5 h-5" />
              {t('donate.now')}
            </CustomButton>

            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm text-center md:text-left">
              © 2024 LE BON SAMARITAIN CI. Tous droits réservés.
            </p>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-white/60">Disponible 24h/24</span>
              <div className="w-2 h-2 bg-hope rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;