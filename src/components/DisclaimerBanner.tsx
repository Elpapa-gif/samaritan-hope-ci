import React from 'react';

const DisclaimerBanner: React.FC = () => {
  return (
    <div className="bg-warmth text-white py-2 overflow-hidden relative z-50">
      <div className="whitespace-nowrap animate-scroll">
        <span className="inline-block px-8 text-sm font-medium">
          ⚠️ Ce site n'est pas le site officiel de L'ONG Le Bon Samaritain. Ce site a été créé dans le cadre d'un devoir de classe comptant pour la formation 1000 sites. ⚠️
        </span>
        <span className="inline-block px-8 text-sm font-medium">
          ⚠️ Ce site n'est pas le site officiel de L'ONG Le Bon Samaritain. Ce site a été créé dans le cadre d'un devoir de classe comptant pour la formation 1000 sites. ⚠️
        </span>
        <span className="inline-block px-8 text-sm font-medium">
          ⚠️ Ce site n'est pas le site officiel de L'ONG Le Bon Samaritain. Ce site a été créé dans le cadre d'un devoir de classe comptant pour la formation 1000 sites. ⚠️
        </span>
      </div>
    </div>
  );
};

export default DisclaimerBanner;