import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Calendar, User, ArrowRight, Play } from 'lucide-react';

const NewsSection: React.FC = () => {
  const { t } = useLanguage();

  const news = [
    {
      id: 1,
      title: 'Distribution de fournitures scolaires à 200 enfants orphelins',
      excerpt: 'Une nouvelle campagne réussie pour la rentrée scolaire 2024',
      date: '15 Octobre 2024',
      author: 'Équipe LE BON SAMARITAIN CI',
      image: '/api/placeholder/400/250',
      category: 'Éducation'
    },
    {
      id: 2,
      title: 'Programme de nutrition pour les mères et enfants de Daoukro',
      excerpt: 'Lancement d\'un nouveau programme nutritionnel bénéficiant à 150 familles',
      date: '8 Octobre 2024',
      author: 'Dr. Kouassi Marie',
      image: '/api/placeholder/400/250',
      category: 'Santé'
    },
    {
      id: 3,
      title: 'Formation en alphabétisation : 80 femmes diplômées',
      excerpt: 'Cérémonie de remise des certificats d\'alphabétisation aux femmes de la région',
      date: '1 Octobre 2024',
      author: 'Équipe Formation',
      image: '/api/placeholder/400/250',
      category: 'Alphabétisation'
    }
  ];

  const testimonials = [
    {
      name: 'Aïcha Traoré',
      role: 'Bénéficiaire du programme d\'alphabétisation',
      content: 'Grâce à LE BON SAMARITAIN CI, j\'ai appris à lire et écrire. Maintenant, je peux aider mes enfants avec leurs devoirs et gérer mon petit commerce.',
      video: true
    },
    {
      name: 'Konan Pierre',
      role: 'Parent d\'enfant scolarisé',
      content: 'Mon fils orphelin a pu continuer ses études grâce à votre soutien. Il est maintenant en classe de 3ème et rêve de devenir médecin.',
      video: false
    },
    {
      name: 'Fatou Ouattara',
      role: 'Veuve assistée',
      content: 'L\'aide que j\'ai reçue m\'a permis de nourrir mes enfants et de recommencer une activité génératrice de revenus. Merci infiniment.',
      video: true
    }
  ];

  return (
    <section id="news" className="py-20 bg-gradient-to-br from-background to-secondary">
      <div className="container mx-auto px-4">
        {/* News Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              {t('nav.news')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Suivez nos dernières actions humanitaires et découvrez l'impact de nos programmes sur le terrain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((article) => (
              <article
                key={article.id}
                className="bg-card rounded-2xl overflow-hidden shadow-gentle hover:shadow-hope transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{article.author}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <button className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium group">
                    Lire la suite
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Témoignages
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Les voix de ceux que nous aidons sont notre plus belle récompense. Découvrez leurs histoires.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-8 shadow-gentle hover:shadow-hope transition-all duration-300 hover:-translate-y-1"
              >
                {testimonial.video && (
                  <div className="relative mb-6">
                    <div className="w-full h-32 bg-gradient-to-br from-primary/20 to-hope/20 rounded-xl flex items-center justify-center cursor-pointer group">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 text-white ml-1" />
                      </div>
                    </div>
                    <span className="absolute top-2 right-2 bg-warmth text-white px-2 py-1 rounded-full text-xs font-medium">
                      Vidéo
                    </span>
                  </div>
                )}
                <blockquote className="text-foreground mb-6 italic leading-relaxed">
                  "{testimonial.content}"
                </blockquote>
                <div className="border-t border-border pt-6">
                  <div className="font-bold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;