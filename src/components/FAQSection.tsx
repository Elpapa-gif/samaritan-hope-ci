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
    <section id="faq" className="py-20 bg-gradient-to-br from-background to-hope/5">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-hope/10 rounded-full mb-6">
            <HelpCircle className="w-8 h-8 text-hope" />
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            {t('faq.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            {t('about.description')}
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto mb-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              type="text"
              placeholder={t('faq.search')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background border-hope/20 focus:border-hope"
            />
          </div>

          {/* Ask New Question Button */}
          <Button 
            onClick={handleNewQuestion}
            variant="outline"
            className="border-hope text-hope hover:bg-hope hover:text-white transition-all duration-300"
          >
            <Mail className="w-4 h-4 mr-2" />
            {t('faq.ask')}
          </Button>
        </div>

        {/* FAQ Content */}
        <div className="max-w-4xl mx-auto">
          {filteredFAQs.length > 0 ? (
            <Accordion type="single" collapsible className="space-y-4">
              {filteredFAQs.map((item) => {
                const IconComponent = item.icon;
                return (
                  <AccordionItem 
                    key={item.id} 
                    value={item.id}
                    className="bg-card rounded-xl border-0 shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
                  >
                    <AccordionTrigger className="px-6 py-6 text-left hover:no-underline hover:bg-hope/5 transition-colors duration-300">
                      <div className="flex items-start gap-4 text-left w-full">
                        <div className="flex-shrink-0 w-10 h-10 bg-hope/10 rounded-full flex items-center justify-center mt-1">
                          <IconComponent className="w-5 h-5 text-hope" />
                        </div>
                        <div className="flex-grow">
                          <h3 className="font-semibold text-foreground text-lg leading-relaxed">
                            {item.question}
                          </h3>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6 pt-0">
                      <div className="ml-14 text-muted-foreground leading-relaxed">
                        {item.answer}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          ) : (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">
                Aucune question trouvée pour "{searchTerm}"
              </p>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-hope/10 to-primary/10 rounded-2xl">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            {t('hero.title')}
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-hope hover:bg-hope/90 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Heart className="w-5 h-5 mr-2" />
              {t('donate.now')}
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-hope text-hope hover:bg-hope hover:text-white transition-all duration-300"
            >
              <Phone className="w-5 h-5 mr-2" />
              {t('contact.us')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;