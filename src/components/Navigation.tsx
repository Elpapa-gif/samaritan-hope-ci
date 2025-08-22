import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CustomButton } from '@/components/ui/custom-button';
import { Globe } from 'lucide-react';

const Navigation: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { key: 'nav.home', href: '#home' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.actions', href: '#actions' },
    { key: 'nav.donors', href: '#donors' },
    { key: 'nav.news', href: '#news' },
    { key: 'nav.charity', href: '#charity' },
    { key: 'faq.title', href: '#faq' },
    { key: 'nav.contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-border z-50 shadow-gentle">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-hero rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">BS</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">LE BON SAMARITAIN CI</h2>
              <p className="text-xs text-muted-foreground">Daoukro, Côte d'Ivoire</p>
            </div>
          </div>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md hover:bg-accent"
              >
                {t(item.key)}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            {/* Language Switcher */}
            <div className="flex items-center space-x-1 bg-secondary rounded-lg p-1">
              <button
                onClick={() => setLanguage('fr')}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                  language === 'fr'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                FR
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                  language === 'en'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                EN
              </button>
            </div>

            {/* Donate Button */}
            <CustomButton variant="donate" size="sm">
              {t('nav.donate')}
            </CustomButton>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;