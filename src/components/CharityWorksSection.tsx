import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { MapPin, Users, Calendar, ArrowRight } from 'lucide-react';

const CharityWorksSection: React.FC = () => {
  const { t } = useLanguage();

  const projects = [
    {
      id: 1,
      title: 'École Communautaire de Daoukro',
      description: 'Construction et équipement d\'une école pour 300 enfants avec 6 salles de classe, bibliothèque et cantine scolaire.',
      location: 'Daoukro, Côte d\'Ivoire',
      beneficiaries: 300,
      date: 'Janvier 2024',
      status: 'Terminé',
      images: ['/api/placeholder/600/400', '/api/placeholder/600/400', '/api/placeholder/600/400']
    },
    {
      id: 2,
      title: 'Centre de Santé Maternel',
      description: 'Rénovation et équipement d\'un centre de santé pour les soins maternels et infantiles avec matériel médical moderne.',
      location: 'Région du N\'Zi',
      beneficiaries: 500,
      date: 'Mars 2024',
      status: 'En cours',
      images: ['/api/placeholder/600/400', '/api/placeholder/600/400']
    },
    {
      id: 3,
      title: 'Programme d\'Alphabétisation des Femmes',
      description: 'Formation de 150 femmes à la lecture, l\'écriture et au calcul avec remise de certificats officiels.',
      location: 'Villages environnants',
      beneficiaries: 150,
      date: 'Septembre 2023',
      status: 'Terminé',
      images: ['/api/placeholder/600/400', '/api/placeholder/600/400', '/api/placeholder/600/400', '/api/placeholder/600/400']
    },
    {
      id: 4,
      title: 'Distribution Alimentaire d\'Urgence',
      description: 'Distribution de vivres et de produits de première nécessité aux familles les plus vulnérables.',
      location: 'Daoukro et environs',
      beneficiaries: 800,
      date: 'Décembre 2023',
      status: 'Récurrent',
      images: ['/api/placeholder/600/400', '/api/placeholder/600/400']
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Terminé':
        return 'bg-hope text-hope-foreground';
      case 'En cours':
        return 'bg-warmth text-warmth-foreground';
      case 'Récurrent':
        return 'bg-primary text-primary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section id="charity" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            {t('nav.charity')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez nos projets réalisés et en cours. Chaque initiative reflète notre engagement envers les communautés défavorisées.
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Image Gallery */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="grid grid-cols-2 gap-4">
                  {project.images.map((image, imgIndex) => (
                    <div
                      key={imgIndex}
                      className={`relative overflow-hidden rounded-xl group cursor-pointer ${
                        imgIndex === 0 && project.images.length > 2 ? 'col-span-2' : ''
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${project.title} - Image ${imgIndex + 1}`}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{project.date}</span>
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold text-foreground">
                    {project.title}
                  </h3>

                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-foreground">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span className="font-medium">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-foreground">
                      <Users className="w-5 h-5 text-hope" />
                      <span className="font-medium">
                        {project.beneficiaries} bénéficiaires
                      </span>
                    </div>
                  </div>

                  <button className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium group">
                    Voir plus de détails
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Impact Statistics */}
        <div className="mt-20 bg-gradient-to-br from-primary/10 to-hope/10 rounded-3xl p-12">
          <h3 className="text-3xl font-bold text-foreground text-center mb-12">
            Notre Impact Global
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">12</div>
              <div className="text-muted-foreground">Projets Réalisés</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-hope mb-2">2,500+</div>
              <div className="text-muted-foreground">Vies Transformées</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-warmth mb-2">15</div>
              <div className="text-muted-foreground">Villages Aidés</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-foreground mb-2">5 ans</div>
              <div className="text-muted-foreground">d'Expérience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CharityWorksSection;