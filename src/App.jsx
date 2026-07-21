import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';
import { ShoppingBag, ChevronRight, Star, Clock, MapPin, Phone, Mail, CheckCircle2, Navigation, Eye, ArrowRight, Menu as MenuIcon, Search, Calendar, Users, User, MessageSquare, X } from 'lucide-react';

const Instagram = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Facebook = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const LogoSVG = ({ className = "w-40 h-auto" }) => (
  <svg viewBox="0 0 200 120" className={className} xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(100, 55)">
      <path d="M-40,10 C-55,-15 -25,-35 -15,-15 C-5,-35 15,-35 25,-15 C35,-35 65,-15 40,10 Z" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round"/>
      <rect x="-35" y="10" width="70" height="15" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="3"/>
    </g>
    <g transform="translate(100, 95)">
      <path d="M-60,5 L-85,-5 L-75,15 L-85,35 L-60,25 Z" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2"/>
      <path d="M60,5 L85,-5 L75,15 L85,35 L60,25 Z" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2"/>
      <path d="M-65,-10 Q0,-20 65,-10 L60,25 Q0,15 -60,25 Z" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2"/>
      <text x="0" y="13" fontFamily="Playfair Display, serif" fontSize="24" fontWeight="bold" textAnchor="middle">
        <tspan fill="#1F1F1F">Delice </tspan>
        <tspan fill="#E63B2E">Max</tspan>
      </text>
    </g>
  </svg>
);

import { NoiseOverlay, MagneticButton } from './ui';
import { products, reviews } from './data';
import EventPage from './EventPage';
import AboutPage from './AboutPage';
import CheckoutPage from './CheckoutPage';
import TicketPage from './TicketPage';
import CartDrawer from './CartDrawer';

gsap.registerPlugin(ScrollTrigger, TextPlugin);

const Navbar = ({ currentView, cartCount, onOpenCart }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = (viewName) => 
    `transition-colors font-medium ${currentView === viewName ? 'text-primary font-bold' : 'hover:text-primary'}`;

  const isDarkBg = isScrolled || currentView !== 'home';

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 px-6 md:px-16 text-white transition-all duration-300 ${isDarkBg ? 'bg-[#0A0A0A] py-4 border-b border-white/10 shadow-md' : 'bg-transparent py-6'}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <LogoSVG className="w-32 md:w-48 h-auto drop-shadow-md cursor-pointer" onClick={() => window.dispatchEvent(new CustomEvent('changeView', { detail: 'home' }))} />
        </div>
        <div className="hidden lg:flex items-center gap-8 font-sans text-sm">
          <a href="#accueil" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('changeView', { detail: 'home' })); }} className={navClass('home')}>Accueil</a>
          <a href="#menu" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('changeView', { detail: 'menu' })); }} className={navClass('menu')}>Menu</a>
          <a href="#apropos" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('changeView', { detail: 'about' })); }} className={navClass('about')}>À propos</a>
          <a href="#!evenements" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('changeView', { detail: 'events' })); }} className={navClass('events')}>Commandes d'évènements</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('changeView', { detail: 'contact' })); }} className={navClass('contact')}>Contact</a>
        </div>
        <div className="flex items-center gap-4 lg:gap-0">
          <button onClick={onOpenCart} className="relative text-white hover:text-primary transition-colors p-2 lg:mr-6">
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-primary text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center translate-x-1 -translate-y-1">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            onClick={onOpenCart}
            className="hidden md:flex bg-primary hover:bg-primary/90 text-black px-6 py-2.5 rounded-xl font-bold items-center gap-2 transition-colors shadow-lg shadow-primary/30"
          >
            <ShoppingBag className="w-4 h-4" /> Commander
          </button>
        </div>
        <button 
          className="lg:hidden text-white hover:text-primary transition-colors p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-6 right-6 mt-2 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl z-50 origin-top animate-in fade-in zoom-in-95 duration-200">
          <div className="flex flex-col gap-2 font-sans text-sm font-medium">
            <a href="#accueil" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('changeView', { detail: 'home' })); setIsMobileMenuOpen(false); }} className={`px-4 py-3 rounded-lg transition-colors ${currentView === 'home' ? 'text-primary bg-white/5' : 'text-white hover:text-primary hover:bg-white/10'}`}>Accueil</a>
            <a href="#menu" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('changeView', { detail: 'menu' })); setIsMobileMenuOpen(false); }} className={`px-4 py-3 rounded-lg transition-colors ${currentView === 'menu' ? 'text-primary bg-white/5' : 'text-white hover:text-primary hover:bg-white/10'}`}>Menu</a>
            <a href="#apropos" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('changeView', { detail: 'about' })); setIsMobileMenuOpen(false); }} className={`px-4 py-3 rounded-lg transition-colors ${currentView === 'about' ? 'text-primary bg-white/5' : 'text-white hover:text-primary hover:bg-white/10'}`}>À propos</a>
            <a href="#!evenements" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('changeView', { detail: 'events' })); setIsMobileMenuOpen(false); }} className={`px-4 py-3 rounded-lg transition-colors ${currentView === 'events' ? 'text-primary bg-white/5' : 'text-white hover:text-primary hover:bg-white/10'}`}>Commandes d'évènements</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('changeView', { detail: 'contact' })); setIsMobileMenuOpen(false); }} className={`px-4 py-3 rounded-lg transition-colors ${currentView === 'contact' ? 'text-primary bg-white/5' : 'text-white hover:text-primary hover:bg-white/10'}`}>Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-elem', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2
      });

      // Blur and fade on scroll
      gsap.to(['.hero-bg', '.hero-content-anim'], {
        scrollTrigger: { 
          trigger: heroRef.current, 
          start: 'top top', 
          end: 'bottom 50%', 
          scrub: true 
        },
        opacity: 0,
        filter: 'blur(20px)'
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="accueil" ref={heroRef} className="relative min-h-[100dvh] w-full bg-[#0a0a0a] flex items-center pt-32 pb-12 px-6 md:px-16 overflow-hidden">
      <div className="hero-bg absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-10"></div>
      <div className="hero-bg absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-[80%_center] md:bg-right opacity-80"></div>
      <div className="hero-content-anim relative z-20 max-w-2xl w-full mt-4 md:mt-0">
        <h1 className="font-serif font-bold text-[3.5rem] md:text-7xl lg:text-[5.5rem] leading-[1.1] mb-6 hero-elem">
          <span className="text-white block">Le meilleur</span>
          <span className="text-primary block">goût.</span>
        </h1>
        <p className="text-white/80 font-sans text-base md:text-lg mb-10 max-w-md leading-relaxed hero-elem">
          Livré jusqu'à chez vous. Une expérience culinaire premium, directement à votre porte, 7 jours sur 7.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 hero-elem">
          <button 
            onClick={(e) => { 
              e.preventDefault(); 
              window.dispatchEvent(new CustomEvent('changeView', { detail: 'menu' })); 
            }}
            className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-transform hover:scale-105 shadow-lg shadow-primary/30"
          >
            <ShoppingBag className="w-5 h-5" /> Commander maintenant
          </button>
          <button 
            onClick={(e) => { 
              e.preventDefault(); 
              window.dispatchEvent(new CustomEvent('changeView', { detail: 'menu' })); 
            }}
            className="bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-transform hover:scale-105 shadow-lg"
          >
            <Eye className="w-5 h-5 text-primary" />
            Voir le menu <ArrowRight className="w-4 h-4 text-primary ml-1" />
          </button>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const fRef = useRef(null);
  const [labels, setLabels] = useState(['Sélection rigoureuse', 'Préparation chef', 'Qualité garantie']);
  const [text, setText] = useState('');
  const [activeDay, setActiveDay] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      setInterval(() => {
        setLabels(prev => {
          const newArr = [...prev];
          newArr.unshift(newArr.pop());
          return newArr;
        });
      }, 3000);

      gsap.to({}, {
        duration: 4,
        repeat: -1,
        onUpdate: function() {
          const fullText = "TELEMETRIE: Qualité confirmée. Fraîcheur 100%.";
          const progress = Math.floor(this.progress() * fullText.length);
          setText(fullText.slice(0, progress));
        }
      });

      const tl = gsap.timeline({repeat: -1, repeatDelay: 1});
      tl.to('.cursor-svg', { x: 120, y: 30, duration: 1, ease: 'power2.inOut' })
        .to('.cursor-svg', { scale: 0.9, duration: 0.1, onComplete: () => setActiveDay(2) })
        .to('.cursor-svg', { scale: 1, duration: 0.1 })
        .to('.cursor-svg', { x: 200, y: 80, duration: 1, ease: 'power2.inOut', delay: 0.5 })
        .to('.cursor-svg', { scale: 0.9, duration: 0.1, onComplete: () => setActiveDay(null) })
        .to('.cursor-svg', { scale: 1, duration: 0.1 })
        .to('.cursor-svg', { opacity: 0, duration: 0.2 });
    }, fRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={fRef} className="py-32 px-6 md:px-12 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <div className="bg-[#1A1A1A] rounded-[2rem] p-8 shadow-sm border border-white/5 relative overflow-hidden h-[300px] flex flex-col">
          <h3 className="font-sans font-semibold text-xl mb-2">Produits Frais</h3>
          <p className="font-mono text-xs text-foreground/60 mb-8">Mécanisme de qualité interne.</p>
          <div className="relative flex-1 mt-4">
            {labels.map((l, i) => (
              <div key={l} className="absolute w-full p-4 rounded-xl border border-white/10 bg-background flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]" style={{ transform: `translateY(${i * 60}px) scale(${1 - i*0.05})`, opacity: 1 - i*0.3, zIndex: 10 - i }}>
                <span className="font-mono text-sm text-foreground">{l}</span>
                <CheckCircle2 className="w-4 h-4 text-primary" />
              </div>
            ))}
          </div>
        </div>
        <div className="bg-[#1A1A1A] rounded-[2rem] p-8 shadow-sm border border-white/5 h-[300px] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-sans font-semibold text-xl">Excellente Qualité</h3>
            <div className="flex items-center gap-2 px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Flux en Direct
            </div>
          </div>
          <div className="flex-1 bg-black rounded-xl p-6 font-mono text-sm text-white/80 relative border border-white/5">
            {text}<span className="inline-block w-2 h-4 bg-primary ml-1 animate-pulse relative top-1"></span>
          </div>
        </div>
        <div className="bg-[#1A1A1A] rounded-[2rem] p-8 shadow-sm border border-white/5 relative h-[300px]">
          <h3 className="font-sans font-semibold text-xl mb-2">Livraison Rapide</h3>
          <p className="font-mono text-xs text-foreground/60 mb-8">Service disponible 7j/7.</p>
          <div className="grid grid-cols-7 gap-2 mb-6">
            {['L','M','M','J','V','S','D'].map((d, i) => (
              <div key={i} className={`aspect-square rounded-lg flex items-center justify-center font-mono text-xs transition-colors border border-white/5 ${activeDay === i ? 'bg-primary text-black font-bold' : 'bg-background text-foreground/50'}`}>
                {d}
              </div>
            ))}
          </div>
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <Navigation className="cursor-svg w-6 h-6 text-primary absolute top-10 left-10 drop-shadow-md" />
          </div>
          <div className="absolute bottom-8 right-8 px-4 py-2 bg-primary text-black font-bold rounded-xl text-xs font-mono">Planifier</div>
        </div>
      </div>
    </section>
  );
};

const Philosophie = () => {
  const pRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.philo-line', {
        scrollTrigger: { trigger: pRef.current, start: 'top 60%' },
        y: 30, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out'
      });
      gsap.to('.parallax-bg', {
        scrollTrigger: { trigger: pRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
        y: '20%'
      });
    }, pRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="propos" ref={pRef} className="relative py-40 px-6 md:px-12 bg-slate text-white overflow-hidden rounded-[3rem] my-10 mx-4 md:mx-12">
      <div className="parallax-bg absolute -top-[20%] left-0 w-full h-[140%] bg-[url('https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
        <p className="philo-line font-sans text-lg md:text-xl text-white/60 mb-8 max-w-2xl">
          La plupart des restaurants se concentrent sur : <span className="font-mono text-white">la quantité et la standardisation.</span>
        </p>
        <h2 className="philo-line font-serif italic text-5xl md:text-7xl lg:text-8xl leading-tight">
          Nous nous concentrons sur : <br/>
          <span className="text-primary">l'excellence.</span>
        </h2>
      </div>
    </section>
  );
};

// --- E. PROTOCOLE ---
const Protocole = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.stack-card');
      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          pin: true,
          pinSpacing: false,
        });
        if (i < cards.length - 1) {
          gsap.to(card, {
            scale: 0.9, opacity: 0.5, filter: 'blur(10px)',
            scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top top', scrub: true }
          });
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const steps = [
    { num: '01', title: 'Préparation', desc: 'Des ingrédients locaux, frais et sélectionnés avec soin pour garantir une qualité optimale à chaque bouchée.', icon: <img src="/111.webp" alt="Préparation" className="w-full h-full object-cover rounded-full" /> },
    { num: '02', title: 'Cuisine', desc: 'Nos chefs préparent chaque commande avec précision et passion, dans le respect de nos standards premium.', icon: <img src="/222.webp" alt="Cuisine" className="w-full h-full object-cover rounded-full" /> },
    { num: '03', title: 'Livraison', desc: 'Livré chez vous rapidement, toujours à la température idéale, grâce à notre service logistique interne.', icon: <img src="/333.webp" alt="Livraison" className="w-full h-full object-cover rounded-full" /> }
  ];

  return (
    <section ref={containerRef} className="bg-background relative">
      {steps.map((step, i) => (
        <div key={i} className="stack-card h-[100dvh] w-full flex items-center justify-center bg-background px-6 md:px-12 border-t border-foreground/5 shadow-[0_-10px_30px_rgba(0,0,0,0.02)] rounded-t-[3rem] relative origin-top z-10">
          <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="font-mono text-primary text-xl mb-4 block">STEP_{step.num}</span>
              <h2 className="font-serif italic text-6xl md:text-7xl mb-6">{step.title}.</h2>
              <p className="font-sans text-lg text-foreground/70 max-w-sm">{step.desc}</p>
            </div>
            <div className="flex justify-center md:justify-end">
              <div className="w-64 h-64 bg-white rounded-full shadow-lg border border-foreground/5 flex items-center justify-center">
                {step.icon}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

// --- F. MENU / PRODUITS POPULAIRES ---
const categoryEmojis = {
  'Tout': '🍽',
  'Pizzas': '🍕',
  'Mini pizza': '🍕',
  'Hamburgers': '🍔',
  'Sandwiches': '🥙',
  'Tacos': '🌮',
  'Fatayas': '🥟',
  'Fataya complète': '🥟',
  'Nems': '🥠',
  'Beignets': '🍩',
  'beignets coco': '🥥',
  'Jus naturels': '🥤',
  'Crèmes': '🍦',
  'Thiakry': '🥣',
  'Ngalakhe': '🍪',
  'Gâteaux': '🍰'
};

const categoryStyles = [
  { class: 'bg-[#EFE4D3] text-[#5E3A25]', hex: '#EFE4D3' }, // Light Beige
  { class: 'bg-[#8B5A2B] text-[#FFFFFF]', hex: '#8B5A2B' }, // Lighter Brown
  { class: 'bg-[#D26A29] text-[#FFFFFF]', hex: '#D26A29' }, // Orange
  { class: 'bg-[#7D8452] text-[#FFFFFF]', hex: '#7D8452' }, // Olive
  { class: 'bg-[#E63B2E] text-[#FFFFFF]', hex: '#E63B2E' }, // Red
  { class: 'bg-[#C084FC] text-[#FFFFFF]', hex: '#C084FC' }, // Bright Mauve
  { class: 'bg-[#B2BBA3] text-[#333333]', hex: '#B2BBA3' }  // Light Green
];

const MenuPage = ({ onAddToCart, onCheckout }) => {
  const [selectedCategory, setSelectedCategory] = useState('Tout');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAll, setShowAll] = useState(false);
  const menuRef = useRef(null);

  const categories = ['Tout', ...new Set(products.map(p => p.category))];

  // Reset showAll when category or search changes
  useEffect(() => {
    setShowAll(false);
  }, [selectedCategory, searchTerm]);

  // Filter products
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.desc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tout' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const displayedProducts = showAll ? filteredProducts : filteredProducts.slice(0, 3);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.menu-card', 
        { y: 30, opacity: 0 },
        { 
          y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: menuRef.current, start: 'top 80%' }
        }
      );
    }, menuRef); 
    return () => ctx.revert();
  }, [selectedCategory, showAll, searchTerm]);

  return (
    <section id="menu" ref={menuRef} className="pt-48 pb-20 px-6 md:px-12 bg-background relative z-20 min-h-screen">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-12">
        
        {/* Left Column: Categories Tag Cloud */}
        <div className="w-full lg:w-[450px] shrink-0">
          <div className="relative mb-8 w-full group">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Rechercher..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#1A1A1A] border border-white/10 focus:border-primary/50 rounded-full py-4 pl-12 pr-4 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-white placeholder:text-white/40"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-x-3 gap-y-3">
            {categories.map((cat, i) => {
              const isSelected = selectedCategory === cat;
              const colorStyle = categoryStyles[i % categoryStyles.length];
              return (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-serif text-base font-medium transition-all duration-300 shadow-md hover:-translate-y-1 ${
                    isSelected 
                    ? `ring-4 ring-primary ring-offset-4 ring-offset-[#0A0A0A] scale-105 ${colorStyle.class}` 
                    : `opacity-90 hover:opacity-100 ${colorStyle.class}`
                  }`}
                >
                  <span className="text-lg">{categoryEmojis[cat] || '🍽'}</span>
                  {cat}
                </button>
              )
            })}
          </div>
        </div>
        
        {/* Right Column: Products */}
        <div className="w-full flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 font-sans text-lg text-white/50 bg-[#1A1A1A] rounded-[2rem] border border-white/5">Aucun produit ne correspond à votre recherche.</div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {displayedProducts.map((p, i) => {
                  const catIndex = categories.indexOf(p.category) > -1 ? categories.indexOf(p.category) : 0;
                  const prodColor = categoryStyles[catIndex % categoryStyles.length].hex;
                  
                  return (
                  <div key={i} className="menu-card bg-[#1A1A1A]/80 backdrop-blur-md rounded-[2rem] overflow-hidden border border-white/10 shadow-sm group hover:shadow-[0_15px_30px_rgba(255,215,0,0.05)] transition-all duration-500 hover:-translate-y-2 flex flex-col relative">
                    <div className="h-40 overflow-hidden relative border-b border-white/5">
                      {p.popular && <div className="absolute top-3 left-3 text-[#0A0A0A] text-[10px] font-bold font-sans px-2 py-1 rounded-full z-10 shadow-md" style={{ backgroundColor: prodColor }}>Populaire</div>}
                      <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent opacity-80"></div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="flex gap-1 text-[#FFD700] mb-2">
                        {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-current" />)}
                      </div>
                      <h4 className="font-sans font-bold text-lg leading-tight text-white mb-1">{p.name}</h4>
                      <p className="text-xs text-white/60 mb-3 font-sans line-clamp-2 flex-1">{p.desc}</p>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <span className="font-sans font-black text-lg" style={{ color: prodColor }}>{p.price}</span>
                      </div>
                      <div className="flex flex-row gap-2 mt-4">
                        <button 
                          onClick={() => onAddToCart(p)}
                          className="flex-1 bg-[#1A1A1A] border-2 px-3 py-2 rounded-xl font-medium flex items-center justify-center gap-1 transition-all hover:scale-105 active:scale-[0.98] group/btn1"
                          style={{ borderColor: prodColor, color: prodColor }}
                          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = prodColor; e.currentTarget.style.color = '#0A0A0A'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#1A1A1A'; e.currentTarget.style.color = prodColor; }}
                        >
                          <ShoppingBag className="w-3 h-3 group-hover/btn1:-translate-y-1 transition-transform" />
                          <span className="text-xs font-bold">Ajouter</span>
                        </button>
                        <button 
                          onClick={() => {
                            onAddToCart(p);
                            onCheckout();
                          }}
                          className="flex-1 bg-[#1A1A1A] border-2 px-3 py-2 rounded-xl font-medium flex items-center justify-center gap-1 transition-all hover:scale-105 active:scale-[0.98] group/btn2"
                          style={{ borderColor: prodColor, color: prodColor }}
                          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = prodColor; e.currentTarget.style.color = '#0A0A0A'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#1A1A1A'; e.currentTarget.style.color = prodColor; }}
                        >
                          <span className="text-xs font-bold">Commander</span>
                          <ArrowRight className="w-3 h-3 group-hover/btn2:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                )})}
              </div>
              
              {!showAll && filteredProducts.length > 3 && (
                <div className="mt-12 flex justify-center">
                  <button 
                    onClick={() => setShowAll(true)}
                    className="bg-[#1A1A1A] border-2 border-white/10 hover:border-primary text-white hover:text-primary px-8 py-3 rounded-xl font-medium transition-all shadow-sm flex items-center gap-2"
                  >
                    Voir plus ({filteredProducts.length - 3} restants) <ArrowRight className="w-4 h-4"/>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

// --- G. AVIS CLIENTS & GALERIE ---
const ReviewsGallery = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-background overflow-hidden border-t border-foreground/5 relative z-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="font-serif italic text-4xl md:text-5xl mb-12">Avis Clients.</h2>
          <div className="space-y-6">
            {reviews.map((r, i) => (
              <div key={i} className="bg-[#1A1A1A] p-6 rounded-[2rem] border border-white/5 shadow-sm transition-transform hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-4">
                  <img src={r.img} alt={r.name} className="w-12 h-12 rounded-full object-cover grayscale" />
                  <div>
                    <h4 className="font-sans font-semibold text-white">{r.name}</h4>
                    <div className="flex text-primary">
                      {[...Array(r.rating)].map((_,j)=><Star key={j} className="w-3 h-3 fill-current"/>)}
                    </div>
                  </div>
                </div>
                <p className="font-sans text-sm text-white/70 italic">"{r.text}"</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-serif italic text-4xl md:text-5xl mb-12">Galerie.</h2>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=600&auto=format&fit=crop" className="rounded-[2rem] h-48 w-full object-cover hover:scale-105 transition-transform duration-500 shadow-sm" />
            <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop" className="rounded-[2rem] h-48 w-full object-cover hover:scale-105 transition-transform duration-500 shadow-sm" />
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=600&auto=format&fit=crop" className="rounded-[2rem] h-48 w-full object-cover col-span-2 hover:scale-105 transition-transform duration-500 shadow-sm" />
          </div>
        </div>
      </div>
    </section>
  );
};

// --- H. FOOTER ---
const Footer = () => {
  return (
    <footer id="contact" className="bg-slate text-white pt-24 pb-12 px-6 md:px-12 rounded-t-[4rem] relative overflow-hidden mt-10 z-30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 relative z-10">
        <div className="md:col-span-2">
          <LogoSVG className="w-40 md:w-56 h-auto mb-6" />
          <p className="font-mono text-white/60 mb-8 max-w-sm text-sm">Le meilleur goût livré jusqu'à chez vous. Une expérience culinaire d'excellence.</p>
          <div className="flex items-center gap-2 bg-white/5 w-max px-4 py-2 rounded-full font-mono text-xs border border-white/10">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Système Opérationnel
          </div>
        </div>
        <div>
          <h4 className="font-sans font-semibold mb-6 text-lg">Contact</h4>
          <ul className="space-y-4 font-mono text-sm text-white/60">
            <li className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer"><Phone className="w-4 h-4"/> 77 506 57 75</li>
            <li className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer"><MapPin className="w-4 h-4"/> Parcelle Assainie</li>
            <li className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer"><Mail className="w-4 h-4"/> contact@delicemax.sn</li>
          </ul>
        </div>
        <div>
          <h4 className="font-sans font-semibold mb-6 text-lg">Réseaux</h4>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors border border-white/10 hover:-translate-y-1"><Instagram className="w-5 h-5"/></a>
            <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors border border-white/10 hover:-translate-y-1"><Facebook className="w-5 h-5"/></a>
            <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors border border-white/10 hover:-translate-y-1 font-bold">W</a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-white/40">
        <p>© 2026 Delice Max. Tous droits réservés.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
          <a href="#" className="hover:text-white transition-colors">Conditions Générales</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('delicemax_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [completedOrder, setCompletedOrder] = useState(null);

  useEffect(() => {
    localStorage.setItem('delicemax_cart', JSON.stringify(cart));
  }, [cart]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id || item.name === product.name);
      if (existing) {
        return prev.map(item => (item.id === product.id || item.name === product.name) ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, id: product.id || product.name, quantity: 1 }];
    });
    showToast(`✓ ${product.name} ajouté au panier`);
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQ = item.quantity + delta;
        return newQ > 0 ? { ...item, quantity: newQ } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((total, item) => {
    const price = parseInt(item.price.replace(/\D/g, '')) || 0;
    return total + (price * item.quantity);
  }, 0);
  const totalFormatted = new Intl.NumberFormat('fr-FR').format(cartTotal);

  useEffect(() => {
    const handleChangeView = (e) => {
      setCurrentView(e.detail);
      window.scrollTo(0, 0);
    };
    window.addEventListener('changeView', handleChangeView);
    return () => {
      window.removeEventListener('changeView', handleChangeView);
    };
  }, []);

  return (
    <>
      <NoiseOverlay />
      
      {/* Navbar is globally rendered and persists */}
      <Navbar 
        currentView={currentView} 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
      />
      
      <main>
        {currentView === 'home' && (
          <>
            <Hero />
            <Features />
            <Philosophie />
            <Protocole />
            <ReviewsGallery />
          </>
        )}
        
        {currentView === 'menu' && (
          <MenuPage 
            onAddToCart={addToCart} 
            onCheckout={() => window.dispatchEvent(new CustomEvent('changeView', { detail: 'checkout' }))} 
          />
        )}
        
        {currentView === 'about' && <AboutPage />}

        {currentView === 'events' && <EventPage />}

        {currentView === 'checkout' && (
          <CheckoutPage 
            cart={cart} 
            total={totalFormatted} 
            onCancel={() => window.dispatchEvent(new CustomEvent('changeView', { detail: 'menu' }))}
            onSuccess={(order) => {
              setCompletedOrder(order);
              clearCart();
              window.dispatchEvent(new CustomEvent('changeView', { detail: 'ticket' }));
            }} 
          />
        )}

        {currentView === 'ticket' && completedOrder && (
          <TicketPage 
            order={completedOrder} 
            onReturn={() => {
              setCompletedOrder(null);
              window.dispatchEvent(new CustomEvent('changeView', { detail: 'home' }));
            }} 
          />
        )}

        {currentView === 'contact' && (
          <div className="min-h-screen flex flex-col justify-end bg-background pt-32">
            <div className="flex-1 flex flex-col items-center justify-center text-center px-6 mb-10">
              <h1 className="font-serif italic text-5xl md:text-7xl text-white mb-6">Contactez-nous</h1>
              <p className="text-white/70 font-sans text-lg max-w-lg">Nous sommes à votre écoute pour toute demande de renseignement ou réservation spéciale.</p>
            </div>
            <Footer />
          </div>
        )}
      </main>
      
      {/* Global Footer is shown everywhere except dedicated views */}
      {currentView !== 'contact' && currentView !== 'events' && currentView !== 'checkout' && currentView !== 'ticket' && <Footer />}

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
        total={totalFormatted}
        onCheckout={() => window.dispatchEvent(new CustomEvent('changeView', { detail: 'checkout' }))}
      />

      {toastMessage && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[150] bg-green-500 text-black px-6 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2 animate-in slide-in-from-bottom fade-in duration-300">
          <CheckCircle2 className="w-5 h-5" />
          {toastMessage}
        </div>
      )}
    </>
  );
}
