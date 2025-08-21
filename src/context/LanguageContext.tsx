import React, { createContext, useContext, useState } from 'react';

export type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.actions': 'Nos Actions',
    'nav.donors': 'Espace Donateurs',
    'nav.donate': 'Faire un Don',
    'nav.news': 'Actualités',
    'nav.charity': 'Œuvres de Charité',
    'nav.contact': 'Nous Contacter',

    // Hero Section
    'hero.title': 'Chaque geste compte',
    'hero.subtitle': 'Ensemble, redonnons espoir aux enfants et aux mères démunies de Côte d\'Ivoire',
    'hero.cta': 'Faire un don maintenant',
    'hero.learn': 'En savoir plus',

    // About Section
    'about.title': 'À propos de nous',
    'about.description': 'L\'ONG LE BON SAMARITAIN CI est une organisation humanitaire basée à Daoukro, Côte d\'Ivoire, dédiée à l\'aide aux enfants et aux mères défavorisés à travers l\'alphabétisation, la scolarisation des orphelins, l\'assistance aux veuves et la fourniture de dons.',
    'about.mission': 'Notre Mission',
    'about.mission.text': 'Transformer des vies par l\'éducation, la santé et la solidarité',

    // Actions Section
    'actions.title': 'Nos Actions Humanitaires',
    'actions.education.title': 'Alphabétisation & Éducation',
    'actions.education.desc': 'Nous offrons des programmes d\'alphabétisation et scolarisons les orphelins pour leur donner un avenir meilleur.',
    'actions.health.title': 'Santé & Nutrition',
    'actions.health.desc': 'Nous fournissons des soins de santé et des programmes nutritionnels pour les enfants et les mères.',
    'actions.support.title': 'Soutien aux Veuves',
    'actions.support.desc': 'Nous assistons les veuves avec des dons et des programmes d\'autonomisation.',
    'actions.protection.title': 'Protection des Orphelins',
    'actions.protection.desc': 'Nous protégeons et éduquons les orphelins pour leur garantir un avenir prometteur.',

    // Contact
    'contact.phone': 'Téléphone',
    'contact.email': 'Email',
    'contact.hours': 'Horaires',
    'contact.hours.value': 'Ouvert 24h/24',

    // Common
    'donate.now': 'Faire un don maintenant',
    'learn.more': 'En savoir plus',
    'contact.us': 'Nous contacter'
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.actions': 'Our Actions',
    'nav.donors': 'Donors Space',
    'nav.donate': 'Donate',
    'nav.news': 'News',
    'nav.charity': 'Charity Works',
    'nav.contact': 'Contact Us',

    // Hero Section
    'hero.title': 'Every gesture counts',
    'hero.subtitle': 'Together, let\'s restore hope to disadvantaged children and mothers in Côte d\'Ivoire',
    'hero.cta': 'Donate now',
    'hero.learn': 'Learn more',

    // About Section
    'about.title': 'About us',
    'about.description': 'The NGO LE BON SAMARITAIN CI is a humanitarian organization based in Daoukro, Côte d\'Ivoire, dedicated to helping disadvantaged children and mothers through literacy, orphan education, assistance to widows and providing donations.',
    'about.mission': 'Our Mission',
    'about.mission.text': 'Transforming lives through education, health and solidarity',

    // Actions Section
    'actions.title': 'Our Humanitarian Actions',
    'actions.education.title': 'Literacy & Education',
    'actions.education.desc': 'We offer literacy programs and educate orphans to give them a better future.',
    'actions.health.title': 'Health & Nutrition',
    'actions.health.desc': 'We provide healthcare and nutritional programs for children and mothers.',
    'actions.support.title': 'Support for Widows',
    'actions.support.desc': 'We assist widows with donations and empowerment programs.',
    'actions.protection.title': 'Orphan Protection',
    'actions.protection.desc': 'We protect and educate orphans to ensure them a promising future.',

    // Contact
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.hours': 'Hours',
    'contact.hours.value': 'Open 24/7',

    // Common
    'donate.now': 'Donate now',
    'learn.more': 'Learn more',
    'contact.us': 'Contact us'
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};