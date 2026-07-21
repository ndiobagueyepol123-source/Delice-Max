import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const AboutPage = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-elem', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={pageRef} className="pt-40 pb-20 px-6 md:px-16 min-h-[80vh] bg-[#0A0A0A] text-white relative z-20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="about-elem font-serif italic text-5xl md:text-7xl mb-8">Notre <span className="text-primary">Histoire.</span></h2>
        
        <p className="about-elem font-sans text-lg md:text-xl text-white/80 leading-relaxed mb-6">
          Chez Delice Max, notre passion est de vous offrir une expérience culinaire premium, alliant la fraîcheur de nos ingrédients à un savoir-faire authentique. Chaque produit est soigneusement préparé pour éveiller vos sens et vous offrir le meilleur goût, directement à votre porte.
        </p>
        
        <p className="about-elem font-sans text-lg md:text-xl text-white/80 leading-relaxed mb-16">
          Nous redéfinissons les standards de la street-food et du service traiteur avec une exigence de qualité stricte, une sélection méticuleuse, et un amour profond pour la gastronomie.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="about-elem bg-[#1A1A1A] p-8 rounded-[2rem] border border-white/5 shadow-sm hover:-translate-y-2 transition-transform">
            <h3 className="text-primary font-bold text-xl mb-4">Fraîcheur Absolue</h3>
            <p className="text-white/60 text-sm">Des produits toujours frais et préparés à la commande.</p>
          </div>
          <div className="about-elem bg-[#1A1A1A] p-8 rounded-[2rem] border border-white/5 shadow-sm hover:-translate-y-2 transition-transform">
            <h3 className="text-primary font-bold text-xl mb-4">Savoir-Faire</h3>
            <p className="text-white/60 text-sm">Une équipe de passionnés dédiée à l'excellence culinaire.</p>
          </div>
          <div className="about-elem bg-[#1A1A1A] p-8 rounded-[2rem] border border-white/5 shadow-sm hover:-translate-y-2 transition-transform">
            <h3 className="text-primary font-bold text-xl mb-4">Service Premium</h3>
            <p className="text-white/60 text-sm">Une livraison rapide et soignée, à la hauteur de vos attentes.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
