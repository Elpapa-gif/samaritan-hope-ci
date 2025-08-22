import React, { useState, useMemo } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, HelpCircle, Heart, Users, MapPin, Clock, BookOpen, Shield, CreditCard, Gift, UserPlus, FileText, Phone, Mail } from 'lucide-react';

const FAQSection: React.FC = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  const faqItems = [
    { id: 'q1', icon: HelpCircle, question: t('faq.q1'), answer: t('faq.a1') },
    { id: 'q2', icon: Heart, question: t('faq.q2'), answer: t('faq.a2') },
    { id: 'q3', icon: MapPin, question: t('faq.q3'), answer: t('faq.a3') },
    { id: 'q4', icon: Clock, question: t('faq.q4'), answer: t('faq.a4') },
    { id: 'q5', icon: BookOpen, question: t('faq.q5'), answer: t('faq.a5') },
    { id: 'q6', icon: Users, question: t('faq.q6'), answer: t('faq.a6') },
    { id: 'q7', icon: Heart, question: t('faq.q7'), answer: t('faq.a7') },
    { id: 'q8', icon: CreditCard, question: t('faq.q8'), answer: t('faq.a8') },
    { id: 'q9', icon: Gift, question: t('faq.q9'), answer: t('faq.a9') },
    { id: 'q10', icon: UserPlus, question: t('faq.q10'), answer: t('faq.a10') },
    { id: 'q11', icon: FileText, question: t('faq.q11'), answer: t('faq.a11') },
    { id: 'q12', icon: Phone, question: t('faq.q12'), answer: t('faq.a12') },
  ];

  const filteredFAQs = useMemo(() => {
    if (!searchTerm) return faqItems;
    
    const searchLower = searchTerm.toLowerCase();
    return faqItems.filter(
      item => 
        item.question.toLowerCase().includes(searchLower) || 
        item.answer.toLowerCase().includes(searchLower)
    );
  }, [searchTerm, faqItems]);

  const handleNewQuestion = () => {
    // Scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="faq" className="relative py-24 overflow-hidden">
      {/* Background with animated gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-hope/5 to-primary/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(var(--hope-rgb),0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(var(--primary-rgb),0.1),transparent_50%)]"></div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-hope/10 rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-16 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-float delay-1000"></div>
      <div className="absolute top-1/2 right-20 w-16 h-16 bg-warmth/10 rounded-full blur-lg animate-float delay-500"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-hope/20 to-primary/20 backdrop-blur-sm rounded-full mb-8 shadow-hope border border-hope/20 animate-float">
            <HelpCircle className="w-10 h-10 text-hope drop-shadow-sm" />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-foreground via-hope to-primary bg-clip-text text-transparent mb-6 leading-tight">
            {t('faq.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
            {t('about.description')}
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-lg mx-auto mb-10 group">
            <div className="absolute inset-0 bg-gradient-to-r from-hope/20 to-primary/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5 transition-colors duration-300 group-focus-within:text-hope" />
              <Input
                type="text"
                placeholder={t('faq.search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-6 py-4 text-lg bg-background/80 backdrop-blur-sm border-2 border-hope/20 focus:border-hope/50 rounded-2xl shadow-gentle hover:shadow-hope transition-all duration-300 focus:scale-[1.02]"
              />
            </div>
          </div>

          {/* Ask New Question Button */}
          <Button 
            onClick={handleNewQuestion}
            size="lg"
            className="group relative overflow-hidden bg-gradient-to-r from-hope to-primary hover:from-hope/90 hover:to-primary/90 text-white border-0 shadow-hope hover:shadow-warm transition-all duration-500 transform hover:scale-105 px-8 py-4 rounded-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <Mail className="w-5 h-5 mr-3 transition-transform duration-300 group-hover:rotate-12" />
            <span className="font-semibold">{t('faq.ask')}</span>
          </Button>
        </div>

        {/* FAQ Content */}
        <div className="max-w-5xl mx-auto">
          {filteredFAQs.length > 0 ? (
            <Accordion type="single" collapsible className="space-y-6">
              {filteredFAQs.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <AccordionItem 
                    key={item.id} 
                    value={item.id}
                    className="group relative overflow-hidden"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Gradient border effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-hope/20 via-primary/20 to-warmth/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-all duration-500 scale-95 group-hover:scale-100"></div>
                    
                    <div className="relative bg-card/80 backdrop-blur-sm rounded-3xl border border-hope/10 shadow-gentle hover:shadow-hope transition-all duration-500 transform hover:scale-[1.02] animate-fade-in">
                      <AccordionTrigger className="px-8 py-8 text-left hover:no-underline group/trigger">
                        <div className="flex items-start gap-6 text-left w-full">
                          <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-hope/20 to-primary/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mt-1 border border-hope/20 shadow-gentle group-hover/trigger:shadow-hope group-hover/trigger:scale-110 transition-all duration-300">
                            <IconComponent className="w-7 h-7 text-hope group-hover/trigger:scale-110 transition-transform duration-300" />
                          </div>
                          <div className="flex-grow">
                            <h3 className="font-bold text-foreground text-xl leading-relaxed group-hover/trigger:text-hope transition-colors duration-300">
                              {item.question}
                            </h3>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-8 pb-8 pt-0">
                        <div className="ml-20 text-muted-foreground leading-relaxed text-lg bg-gradient-to-r from-muted/30 to-transparent p-6 rounded-2xl border-l-4 border-hope/30">
                          {item.answer}
                        </div>
                      </AccordionContent>
                    </div>
                  </AccordionItem>
                );
              })}
            </Accordion>
          ) : (
            <div className="text-center py-16 animate-fade-in">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-to-r from-hope/20 to-primary/20 rounded-full blur-xl"></div>
                <div className="relative bg-card/80 backdrop-blur-sm p-8 rounded-3xl border border-hope/20 shadow-gentle">
                  <Search className="w-16 h-16 text-muted-foreground mx-auto mb-6 animate-pulse" />
                  <p className="text-muted-foreground text-xl">
                    Aucune question trouvée pour "<span className="text-hope font-semibold">{searchTerm}</span>"
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="relative mt-24 overflow-hidden animate-fade-in">
          {/* Background effects */}
          <div className="absolute inset-0 bg-gradient-to-r from-hope/20 via-primary/20 to-warmth/20 rounded-3xl blur"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-background/90 to-background/70 rounded-3xl"></div>
          
          <div className="relative text-center p-12 backdrop-blur-sm border border-hope/20 rounded-3xl shadow-hope">
            <div className="absolute top-6 left-6 w-12 h-12 bg-hope/20 rounded-full blur animate-pulse"></div>
            <div className="absolute bottom-6 right-6 w-16 h-16 bg-primary/20 rounded-full blur animate-pulse delay-700"></div>
            
            <h3 className="text-4xl font-bold bg-gradient-to-r from-hope via-primary to-warmth bg-clip-text text-transparent mb-6">
              {t('hero.title')}
            </h3>
            <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg"
                className="group relative overflow-hidden bg-gradient-to-r from-hope to-primary hover:from-hope/90 hover:to-primary/90 text-white border-0 shadow-hope hover:shadow-warm transition-all duration-500 transform hover:scale-105 px-10 py-4 rounded-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Heart className="w-6 h-6 mr-3 transition-transform duration-300 group-hover:scale-110 group-hover:text-red-200" />
                <span className="font-bold text-lg">{t('donate.now')}</span>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="group relative overflow-hidden border-2 border-hope/50 text-hope hover:bg-hope hover:text-white transition-all duration-500 transform hover:scale-105 px-10 py-4 rounded-2xl backdrop-blur-sm bg-background/50"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-hope/10 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Phone className="w-6 h-6 mr-3 transition-transform duration-300 group-hover:rotate-12" />
                <span className="font-bold text-lg">{t('contact.us')}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;