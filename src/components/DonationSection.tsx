import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CustomButton } from '@/components/ui/custom-button';
import { CreditCard, Smartphone, Banknote, Zap } from 'lucide-react';

const DonationSection: React.FC = () => {
  const { t } = useLanguage();

  const paymentMethods = [
    {
      name: 'Moov Money',
      icon: Smartphone,
      color: 'from-blue-500 to-blue-600',
      description: 'Paiement mobile sécurisé'
    },
    {
      name: 'MTN Mobile Money',
      icon: Smartphone,
      color: 'from-yellow-500 to-yellow-600',
      description: 'Solution de paiement mobile'
    },
    {
      name: 'Orange Money',
      icon: Smartphone,
      color: 'from-orange-500 to-orange-600',
      description: 'Transfert d\'argent mobile'
    },
    {
      name: 'Wave',
      icon: Zap,
      color: 'from-purple-500 to-purple-600',
      description: 'Paiement digital rapide'
    },
    {
      name: 'Carte Bancaire',
      icon: CreditCard,
      color: 'from-gray-600 to-gray-700',
      description: 'Visa, Mastercard acceptées'
    },
    {
      name: 'PayPal',
      icon: CreditCard,
      color: 'from-blue-600 to-blue-700',
      description: 'Paiement international'
    }
  ];

  const amounts = [5000, 10000, 25000, 50000, 100000];

  return (
    <section id="donate" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            {t('nav.donate')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Votre générosité transforme des vies. Choisissez le montant et le mode de paiement qui vous convient.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Amount Selection */}
          <div className="bg-card rounded-3xl p-8 shadow-gentle mb-8">
            <h3 className="text-2xl font-bold text-foreground text-center mb-6">
              Choisissez votre montant
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
              {amounts.map((amount) => (
                <button
                  key={amount}
                  className="p-4 border-2 border-border rounded-xl hover:border-primary hover:bg-primary/5 transition-all duration-200 text-center"
                >
                  <div className="text-lg font-bold text-foreground">
                    {amount.toLocaleString()} FCFA
                  </div>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Montant personnalisé"
                className="flex-1 p-4 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <span className="flex items-center px-4 text-muted-foreground font-medium">
                FCFA
              </span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-card rounded-3xl p-8 shadow-gentle">
            <h3 className="text-2xl font-bold text-foreground text-center mb-8">
              Modes de Paiement
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paymentMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <div
                    key={index}
                    className="group cursor-pointer"
                  >
                    <div className="bg-card border-2 border-border rounded-2xl p-6 hover:border-primary hover:shadow-gentle transition-all duration-300 hover:-translate-y-1 text-center">
                      <div className={`w-16 h-16 bg-gradient-to-br ${method.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="text-lg font-bold text-foreground mb-2">
                        {method.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {method.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-center mt-8">
              <CustomButton variant="donate" size="xl" className="w-full md:w-auto">
                Procéder au Paiement Sécurisé
              </CustomButton>
              <p className="text-sm text-muted-foreground mt-4">
                🔒 Paiement 100% sécurisé - Vos données sont protégées
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationSection;