import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Users, MapPin, Clock, Phone, User, MessageSquare, X, ShoppingBag, Plus, Minus, Check, ChevronDown, Heart, Baby, Gift, Presentation, Briefcase, GlassWater, PartyPopper, Cake, LayoutGrid } from 'lucide-react';
import { products } from './data';

gsap.registerPlugin(ScrollTrigger);

const EventPage = () => {
  const pageRef = useRef(null);
  const [formData, setFormData] = useState({
    nom: '',
    phone: '',
    date: '',
    heure: '',
    adresse: '',
    personnes: '',
    type: 'Mariage',
    message: ''
  });

  const [selectedProducts, setSelectedProducts] = useState([{ id: Date.now(), product: '', quantity: '' }]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [openProductDropdownId, setOpenProductDropdownId] = useState(null);

  const eventTypeOptions = [
    { id: 'Mariage', icon: Heart },
    { id: 'Baptême', icon: Baby },
    { id: 'Anniversaire', icon: Gift },
    { id: 'Conférence', icon: Presentation },
    { id: 'Réunion', icon: Briefcase },
    { id: 'Buffet', icon: LayoutGrid },
    { id: 'Cocktail', icon: GlassWater },
    { id: 'Entreprise', icon: Briefcase },
    { id: 'Cérémonie', icon: PartyPopper },
    { id: 'Autres', icon: Cake }
  ];

  const addProductRow = () => {
    setSelectedProducts([...selectedProducts, { id: Date.now(), product: '', quantity: '' }]);
  };

  const removeProductRow = (id) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== id));
  };

  const handleProductChange = (id, field, value) => {
    setSelectedProducts(selectedProducts.map(p => 
      p.id === id ? { ...p, [field]: value } : p
    ));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isFormFilled = formData.nom && formData.phone && formData.date && formData.heure && formData.adresse && formData.personnes && formData.type;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormFilled) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    let msg = `══════════════════════\n`;
    msg += `📅 DEMANDE D'ÉVÉNEMENT\n`;
    msg += `══════════════════════\n`;
    
    msg += `👤 CLIENT\n`;
    msg += `Nom: ${formData.nom}\n`;
    msg += `Téléphone: ${formData.phone}\n`;
    msg += `══════════════════════\n`;
    
    msg += `📍 DÉTAILS DE L'ÉVÉNEMENT\n`;
    msg += `Type: ${formData.type}\n`;
    msg += `Date: ${formData.date}\n`;
    msg += `Heure: ${formData.heure}\n`;
    msg += `Adresse: ${formData.adresse}\n`;
    msg += `Personnes: ${formData.personnes}\n`;
    msg += `══════════════════════\n`;
    
    const validProducts = selectedProducts.filter(p => p.product && p.quantity);
    if (validProducts.length > 0) {
      msg += `🛒 PRODUITS SOUHAITÉS\n`;
      validProducts.forEach(item => {
        msg += `▪ ${item.product}\n`;
        msg += `  Qté : ${item.quantity}\n`;
      });
      msg += `══════════════════════\n`;
    }
    
    if (formData.message) {
      msg += `📝 NOTES / PRÉCISIONS\n`;
      msg += `${formData.message}\n`;
      msg += `══════════════════════\n`;
    }
    
    msg += `Merci pour votre confiance !`;

    const phoneNumber = '221775065775';
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleExit = () => {
    window.dispatchEvent(new CustomEvent('changeView', { detail: 'home' }));
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.event-elem', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
      });
      gsap.from('.event-card', {
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.events-grid',
          start: 'top 80%'
        }
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const eventTypes = [
    { name: 'Mariage', img: '/mariage.webp' },
    { name: 'Baptême', img: '/baptem.webp' },
    { name: 'Anniversaire', img: '/aniverser.webp' },
    { name: 'Gamou', img: '/gamou.webp' },
    { name: 'Magal', img: '/magal.webp' },
    { name: 'Conférence', img: '/conference.webp' }
  ];

  return (
    <div ref={pageRef} className="bg-background min-h-screen pt-0 pb-24 relative">
      {/* Banner */}
      <section className="relative w-full min-h-[70vh] md:min-h-[80vh] flex flex-col items-center justify-center pt-32 px-6 overflow-hidden rounded-b-[4rem] mb-20 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/90 z-10"></div>
        <img src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2000&auto=format&fit=crop" alt="Events Banner" className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative z-20 text-center max-w-5xl mx-auto mt-12">
          <span className="font-mono text-primary text-sm md:text-base tracking-[0.3em] mb-6 block event-elem">SERVICE TRAITEUR PREMIUM</span>
          <h1 className="font-sans font-black uppercase tracking-tighter text-[3rem] md:text-7xl lg:text-[6rem] leading-[0.9] text-white event-elem">
            Nous organisons vos événements avec des <br/>
            <span className="text-primary font-serif italic normal-case tracking-normal font-light">saveurs inoubliables.</span>
          </h1>
        </div>
      </section>

      {/* Event Types */}
      <section className="max-w-7xl mx-auto px-6 mb-32 events-grid">
        <div className="text-center mb-16">
          <h2 className="font-serif italic text-4xl md:text-5xl text-foreground mb-4">Événements sur mesure</h2>
          <p className="font-sans text-foreground/60 max-w-2xl mx-auto">Peu importe l'occasion, nous créons une expérience gastronomique qui marquera vos convives.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {eventTypes.map((et, i) => (
            <div key={i} className="event-card relative h-80 rounded-[2rem] overflow-hidden group shadow-lg">
              <img src={et.img} alt={et.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <h3 className="text-white font-serif italic text-3xl">{et.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-[2.5rem] md:rounded-[3rem] p-10 md:p-20 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100 relative overflow-hidden">
          {/* decorative blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-16">
              <span className="font-sans font-bold text-primary/80 text-sm tracking-widest uppercase mb-3 block">Réservation</span>
              <h2 className="font-sans font-black tracking-tight text-4xl md:text-5xl text-[#0F0F0F] mb-4">Commander un événement</h2>
              <p className="font-sans text-gray-500 text-lg max-w-2xl mx-auto">Veuillez remplir les informations ci-dessous. Notre équipe vous recontactera très rapidement pour finaliser les détails.</p>
            </div>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10" onSubmit={handleSubmit}>
              <div className="space-y-3 group">
                <label className="font-sans text-sm font-semibold text-gray-700 flex items-center gap-2"><User className="w-4.5 h-4.5 text-gray-400 group-focus-within:text-primary transition-colors duration-300"/> Nom complet</label>
                <input type="text" name="nom" value={formData.nom} onChange={handleChange} className="w-full bg-[#F9FAFB] text-[#0F0F0F] rounded-2xl px-5 py-4 border border-transparent focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300 font-sans shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] placeholder:text-gray-400 hover:bg-[#F3F4F6]" placeholder="Ex: Khady Fall" />
              </div>
              <div className="space-y-3 group">
                <label className="font-sans text-sm font-semibold text-gray-700 flex items-center gap-2"><Phone className="w-4.5 h-4.5 text-gray-400 group-focus-within:text-primary transition-colors duration-300"/> Téléphone</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-[#F9FAFB] text-[#0F0F0F] rounded-2xl px-5 py-4 border border-transparent focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300 font-sans shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] placeholder:text-gray-400 hover:bg-[#F3F4F6]" placeholder="+221 xx xxx xx xx" />
              </div>
              <div className="space-y-3 group">
                <label className="font-sans text-sm font-semibold text-gray-700 flex items-center gap-2"><Calendar className="w-4.5 h-4.5 text-gray-400 group-focus-within:text-primary transition-colors duration-300"/> Date prévue</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full bg-[#F9FAFB] text-[#0F0F0F] rounded-2xl px-5 py-4 border border-transparent focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300 font-sans shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:bg-[#F3F4F6]" />
              </div>
              <div className="space-y-3 group">
                <label className="font-sans text-sm font-semibold text-gray-700 flex items-center gap-2"><Clock className="w-4.5 h-4.5 text-gray-400 group-focus-within:text-primary transition-colors duration-300"/> Heure</label>
                <input type="time" name="heure" value={formData.heure} onChange={handleChange} className="w-full bg-[#F9FAFB] text-[#0F0F0F] rounded-2xl px-5 py-4 border border-transparent focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300 font-sans shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:bg-[#F3F4F6]" />
              </div>
              <div className="space-y-3 md:col-span-2 group">
                <label className="font-sans text-sm font-semibold text-gray-700 flex items-center gap-2"><MapPin className="w-4.5 h-4.5 text-gray-400 group-focus-within:text-primary transition-colors duration-300"/> Adresse de l'événement</label>
                <input type="text" name="adresse" value={formData.adresse} onChange={handleChange} className="w-full bg-[#F9FAFB] text-[#0F0F0F] rounded-2xl px-5 py-4 border border-transparent focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300 font-sans shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] placeholder:text-gray-400 hover:bg-[#F3F4F6]" placeholder="Lieu exact (Ville, Quartier...)" />
              </div>
              <div className="space-y-3 group">
                <label className="font-sans text-sm font-semibold text-gray-700 flex items-center gap-2"><Users className="w-4.5 h-4.5 text-gray-400 group-focus-within:text-primary transition-colors duration-300"/> Nombre de personnes estimées</label>
                <input type="number" name="personnes" value={formData.personnes} onChange={handleChange} min="1" className="w-full bg-[#F9FAFB] text-[#0F0F0F] rounded-2xl px-5 py-4 border border-transparent focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300 font-sans shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] placeholder:text-gray-400 hover:bg-[#F3F4F6]" placeholder="Ex: 50" />
              </div>
              {/* Type de prestation - Custom Dropdown */}
              <div className="space-y-3 group relative z-50">
                <label className="font-sans text-sm font-semibold text-gray-700 flex items-center gap-2"><LayoutGrid className="w-4.5 h-4.5 text-gray-400 group-focus-within:text-primary transition-colors duration-300"/> Type de prestation</label>
                
                <div className="relative">
                  <button 
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={`w-full bg-[#F9FAFB] text-[#0F0F0F] rounded-2xl px-5 py-4 border flex items-center justify-between transition-all duration-300 font-sans shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:bg-[#F3F4F6] ${isDropdownOpen ? 'border-primary ring-4 ring-primary/10 bg-white' : 'border-transparent'}`}
                  >
                    <span className="flex items-center gap-3">
                      {React.createElement(eventTypeOptions.find(o => o.id === formData.type)?.icon || LayoutGrid, { className: 'w-5 h-5 text-primary' })}
                      <span className="font-semibold">{formData.type}</span>
                    </span>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="max-h-64 overflow-y-auto p-2 scrollbar-thin">
                        {eventTypeOptions.map(option => (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => {
                              setFormData({ ...formData, type: option.id });
                              setIsDropdownOpen(false);
                            }}
                            className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-colors duration-200 ${formData.type === option.id ? 'bg-primary/5' : 'hover:bg-gray-50'}`}
                          >
                            <span className="flex items-center gap-3">
                              {React.createElement(option.icon, { className: `w-5 h-5 ${formData.type === option.id ? 'text-primary' : 'text-gray-400 group-hover:text-primary'}` })}
                              <span className={`font-medium ${formData.type === option.id ? 'text-primary' : 'text-gray-700'}`}>{option.id}</span>
                            </span>
                            {formData.type === option.id && <Check className="w-5 h-5 text-primary" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Premium Product Selection Grid */}
              <div className="space-y-6 md:col-span-2 mt-4 bg-[#F9FAFB]/50 p-6 md:p-10 rounded-[2rem] border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <ShoppingBag className="w-6 h-6 text-primary" />
                  <h3 className="font-sans text-xl font-bold text-[#0F0F0F]">Vos choix de produits</h3>
                  <span className="text-gray-400 text-sm font-medium ml-2">(Optionnel)</span>
                </div>

                {selectedProducts.map((sp, idx) => {
                  const selectedProductData = products.find(p => p.name === sp.product);

                  return (
                    <div key={sp.id} className="relative bg-white rounded-3xl p-4 md:p-6 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col md:flex-row gap-6 items-center transition-all duration-300">
                      
                      {!selectedProductData ? (
                        // State 1: Custom Selection Dropdown
                        <div className="w-full flex-1 relative z-40">
                          <label className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Choisir un produit</label>
                          <div className="relative">
                            <button 
                              type="button"
                              onClick={() => setOpenProductDropdownId(openProductDropdownId === sp.id ? null : sp.id)}
                              className={`w-full bg-[#F9FAFB] text-[#0F0F0F] rounded-2xl px-5 py-4 border flex items-center justify-between transition-all duration-300 font-sans shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:bg-[#F3F4F6] ${openProductDropdownId === sp.id ? 'border-primary ring-4 ring-primary/10 bg-white' : 'border-transparent'}`}
                            >
                              <span className="flex items-center gap-3">
                                <ShoppingBag className={`w-5 h-5 ${openProductDropdownId === sp.id ? 'text-primary' : 'text-gray-400'}`} />
                                <span className={`font-medium ${sp.product ? 'text-[#0F0F0F]' : 'text-gray-400'}`}>
                                  {sp.product || "Sélectionnez dans notre catalogue..."}
                                </span>
                              </span>
                              <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openProductDropdownId === sp.id ? 'rotate-180' : ''}`} />
                            </button>

                            {openProductDropdownId === sp.id && (
                              <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                                <div className="max-h-64 overflow-y-auto p-2 scrollbar-thin">
                                  {products.map(p => (
                                    <button
                                      key={p.name}
                                      type="button"
                                      onClick={() => {
                                        handleProductChange(sp.id, 'product', p.name);
                                        setOpenProductDropdownId(null);
                                      }}
                                      className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-colors duration-200 ${sp.product === p.name ? 'bg-primary/5' : 'hover:bg-gray-50'}`}
                                    >
                                      <span className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0 bg-gray-50">
                                          <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                                        </div>
                                        <span className={`font-medium ${sp.product === p.name ? 'text-primary' : 'text-gray-700'}`}>{p.name}</span>
                                      </span>
                                      {sp.product === p.name && <Check className="w-5 h-5 text-primary" />}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        // State 2: Selected Product View
                        <div className="flex-1 flex flex-col sm:flex-row items-center gap-6 w-full animate-in fade-in zoom-in-95 duration-300">
                          <div className="h-24 w-24 sm:h-20 sm:w-20 shrink-0 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 shadow-inner">
                            <img src={selectedProductData.img} alt={selectedProductData.name} className="w-full h-full object-cover" />
                          </div>
                          
                          <div className="flex-1 text-center sm:text-left">
                            <h4 className="font-sans font-bold text-lg text-[#0F0F0F]">{selectedProductData.name}</h4>
                            <button 
                              type="button" 
                              onClick={() => handleProductChange(sp.id, 'product', '')}
                              className="text-sm text-primary hover:underline mt-1"
                            >
                              Changer de produit
                            </button>
                          </div>
                          
                          <div className="w-full sm:w-auto flex items-center gap-4">
                            <div className="flex-1 sm:w-32">
                              <label className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block text-center sm:text-left">Quantité</label>
                              <input 
                                type="number" 
                                min="1"
                                value={sp.quantity} 
                                onChange={(e) => handleProductChange(sp.id, 'quantity', e.target.value)} 
                                autoComplete="off"
                                className="w-full bg-[#F9FAFB] text-[#0F0F0F] rounded-2xl px-5 py-3 border border-transparent focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300 font-sans font-semibold text-center shadow-sm hover:bg-[#F3F4F6]" 
                                placeholder="0" 
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Delete Button */}
                      {selectedProducts.length > 1 && (
                        <button 
                          type="button"
                          onClick={() => removeProductRow(sp.id)}
                          className="absolute top-[-10px] right-[-10px] sm:relative sm:top-0 sm:right-0 bg-white sm:bg-transparent text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 md:p-4 rounded-full md:rounded-2xl shrink-0 transition-all shadow-md sm:shadow-none border border-gray-100 sm:border-none"
                          title="Supprimer ce produit"
                        >
                          <X className="w-5 h-5 md:w-6 md:h-6" />
                        </button>
                      )}
                    </div>
                  );
                })}
                
                <button 
                  type="button" 
                  onClick={addProductRow}
                  className="text-primary font-semibold text-sm md:text-base flex items-center gap-2 hover:opacity-80 transition-all mt-4"
                >
                  <span className="bg-primary/10 text-primary p-2 rounded-full"><Plus className="w-4 h-4 md:w-5 md:h-5" /></span>
                  Ajouter un autre produit à ma commande
                </button>
              </div>

              <div className="space-y-3 md:col-span-2 group">
                <label className="font-sans text-sm font-semibold text-gray-700 flex items-center gap-2"><MessageSquare className="w-4.5 h-4.5 text-gray-400 group-focus-within:text-primary transition-colors duration-300"/> Notes / Précisions</label>
                <textarea rows="4" name="message" value={formData.message} onChange={handleChange} className="w-full bg-[#F9FAFB] text-[#0F0F0F] rounded-2xl px-5 py-4 border border-transparent focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300 resize-none font-sans shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] placeholder:text-gray-400 hover:bg-[#F3F4F6]" placeholder="Précisez vos besoins particuliers (allergies, thème...)"></textarea>
              </div>

              <div className="md:col-span-2 flex justify-center mt-12">
                <button type="submit" className="bg-gradient-to-r from-primary to-[#ff5a5a] text-white px-12 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-10px_rgba(230,59,46,0.5)] shadow-[0_10px_20px_-10px_rgba(230,59,46,0.3)] w-full sm:w-auto">
                  Valider la commande
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventPage;
