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

    // FAQ Section
    'faq.title': 'Questions Fréquemment Posées',
    'faq.search': 'Rechercher une question...',
    'faq.ask': 'Poser une nouvelle question',
    'faq.q1': 'Qu\'est-ce que l\'ONG Le Bon Samaritain CI ?',
    'faq.a1': 'L\'ONG Le Bon Samaritain CI est une organisation humanitaire à but non lucratif basée à Daoukro, en Côte d\'Ivoire. Nous nous consacrons à améliorer les conditions de vie des enfants défavorisés, des mères et des veuves dans notre communauté à travers des programmes d\'alphabétisation, de scolarisation et d\'assistance sociale.',
    'faq.q2': 'Quelle est votre mission et vos objectifs principaux ?',
    'faq.a2': 'Notre mission est de transformer des vies par l\'éducation, la santé et la solidarité. Nous visons à alphabétiser les adultes, scolariser les orphelins, soutenir les veuves et fournir des soins de santé aux enfants et mères défavorisés.',
    'faq.q3': 'Où êtes-vous situés ?',
    'faq.a3': 'Notre siège social est situé à Daoukro, région du N\'zi, Côte d\'Ivoire. Nous intervenons principalement dans cette région mais étendons nos actions selon les besoins identifiés.',
    'faq.q4': 'Depuis quand existez-vous ?',
    'faq.a4': 'L\'ONG Le Bon Samaritain CI œuvre depuis plusieurs années au service des communautés défavorisées. Notre engagement s\'inscrit dans la durée avec une vision de développement durable.',
    'faq.q5': 'Dans quels domaines intervenez-vous ?',
    'faq.a5': 'Nous intervenons dans quatre domaines principaux : l\'alphabétisation et l\'éducation, la santé et nutrition, la protection des orphelins, et l\'autonomisation des femmes veuves.',
    'faq.q6': 'Qui peut bénéficier de votre aide ?',
    'faq.a6': 'Nos programmes s\'adressent aux enfants orphelins, aux mères célibataires, aux veuves en situation de précarité, et aux adultes non alphabétisés de notre région d\'intervention.',
    'faq.q7': 'Comment puis-je faire un don ?',
    'faq.a7': 'Vous pouvez faire un don via notre site web en utilisant Moov Money, MTN Mobile Money, Orange Money, Wave, carte bancaire ou PayPal. Contactez-nous au 0747638320 pour plus d\'informations.',
    'faq.q8': 'Quels moyens de paiement acceptez-vous ?',
    'faq.a8': 'Nous acceptons tous les portefeuilles électroniques ivoiriens (Moov, MTN, Orange, Wave), les cartes bancaires et PayPal pour faciliter vos dons depuis n\'importe où dans le monde.',
    'faq.q9': 'Puis-je faire un don en nature ?',
    'faq.a9': 'Oui, nous acceptons les dons en nature : vêtements, fournitures scolaires, médicaments, nourriture non périssable. Contactez-nous pour organiser la collecte.',
    'faq.q10': 'Comment devenir bénévole ?',
    'faq.a10': 'Rejoignez notre équipe en nous contactant par email à adouakouataijonas01@gmail.com ou par téléphone au 0747638320. Nous recherchons des personnes motivées pour nos programmes d\'éducation et d\'assistance.',
    'faq.q11': 'Publiez-vous des rapports d\'activités ?',
    'faq.a11': 'Oui, nous publions régulièrement des rapports sur nos activités et l\'utilisation des fonds. Inscrivez-vous à notre newsletter pour recevoir ces informations.',
    'faq.q12': 'Comment nous contacter ?',
    'faq.a12': 'Vous pouvez nous joindre 24h/24 au +225 0747638320 ou par email à adouakouataijonas01@gmail.com. Suivez-nous aussi sur nos réseaux sociaux.',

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

    // FAQ Section
    'faq.title': 'Frequently Asked Questions',
    'faq.search': 'Search for a question...',
    'faq.ask': 'Ask a new question',
    'faq.q1': 'What is Le Bon Samaritain CI NGO?',
    'faq.a1': 'Le Bon Samaritain CI NGO is a non-profit humanitarian organization based in Daoukro, Côte d\'Ivoire. We are dedicated to improving the living conditions of disadvantaged children, mothers and widows in our community through literacy, education and social assistance programs.',
    'faq.q2': 'What is your mission and main objectives?',
    'faq.a2': 'Our mission is to transform lives through education, health and solidarity. We aim to provide literacy to adults, educate orphans, support widows and provide healthcare to disadvantaged children and mothers.',
    'faq.q3': 'Where are you located?',
    'faq.a3': 'Our headquarters is located in Daoukro, N\'zi region, Côte d\'Ivoire. We mainly operate in this region but extend our actions according to identified needs.',
    'faq.q4': 'Since when have you been operating?',
    'faq.a4': 'Le Bon Samaritain CI NGO has been working for several years in service of disadvantaged communities. Our commitment is long-term with a sustainable development vision.',
    'faq.q5': 'In which fields do you operate?',
    'faq.a5': 'We operate in four main areas: literacy and education, health and nutrition, orphan protection, and empowerment of widowed women.',
    'faq.q6': 'Who can benefit from your assistance?',
    'faq.a6': 'Our programs target orphaned children, single mothers, widows in precarious situations, and non-literate adults in our intervention region.',
    'faq.q7': 'How can I make a donation?',
    'faq.a7': 'You can donate through our website using Moov Money, MTN Mobile Money, Orange Money, Wave, bank card or PayPal. Contact us at 0747638320 for more information.',
    'faq.q8': 'Which payment methods do you accept?',
    'faq.a8': 'We accept all Ivorian electronic wallets (Moov, MTN, Orange, Wave), bank cards and PayPal to facilitate your donations from anywhere in the world.',
    'faq.q9': 'Can I donate goods instead of money?',
    'faq.a9': 'Yes, we accept donations in kind: clothing, school supplies, medicines, non-perishable food. Contact us to organize collection.',
    'faq.q10': 'How to become a volunteer?',
    'faq.a10': 'Join our team by contacting us by email at adouakouataijonas01@gmail.com or by phone at 0747638320. We are looking for motivated people for our education and assistance programs.',
    'faq.q11': 'Do you publish activity reports?',
    'faq.a11': 'Yes, we regularly publish reports on our activities and fund usage. Subscribe to our newsletter to receive this information.',
    'faq.q12': 'How can we contact you?',
    'faq.a12': 'You can reach us 24/7 at +225 0747638320 or by email at adouakouataijonas01@gmail.com. Follow us also on our social networks.',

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