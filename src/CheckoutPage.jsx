import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, MapPin, Clock, Phone, User, FileText } from 'lucide-react';

export default function CheckoutPage({ cart, total, onCancel, onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    neighborhood: '',
    comments: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Le nom est requis';
    if (!formData.phone.trim()) newErrors.phone = 'Le téléphone est requis';
    if (!formData.city.trim()) newErrors.city = 'La ville est requise';
    if (!formData.neighborhood.trim()) newErrors.neighborhood = 'Le quartier est requis';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const order = {
        id: `DM-${new Date().toISOString().slice(0,10).replace(/-/g, '')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        customer: formData,
        items: cart,
        total: total,
        dateCreated: new Date().toLocaleString()
      };
      onSuccess(order);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-32 px-6 flex flex-col items-center text-center">
        <h2 className="text-3xl font-serif text-white mb-4">Votre panier est vide</h2>
        <button onClick={onCancel} className="text-primary hover:underline">Retourner au menu</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 bg-background relative z-20 animate-in fade-in zoom-in-95 duration-300">
      <div className="max-w-4xl mx-auto">
        
        <button 
          onClick={onCancel}
          className="flex items-center gap-2 text-white/60 hover:text-primary transition-colors mb-8 font-medium"
        >
          <ArrowLeft className="w-5 h-5" /> Retour au menu
        </button>
        
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center border border-primary/50 text-primary">
            <CheckCircle className="w-6 h-6" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">Finaliser la commande</h1>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column: Form */}
          <div className="space-y-8">
            {/* Section 1: Coordonnées */}
            <div className="bg-[#1A1A1A] p-6 rounded-[2rem] border border-white/10 shadow-lg">
              <h3 className="text-xl font-sans font-bold text-white mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
                <User className="w-5 h-5 text-primary" /> Vos informations
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-white/60 mb-1">Nom complet *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} className={`w-full bg-black/50 border ${errors.name ? 'border-red-500' : 'border-white/10 focus:border-primary/50'} rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary`} placeholder="Ex: Khady Fall" />
                  {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name}</span>}
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-1">Téléphone *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={`w-full bg-black/50 border ${errors.phone ? 'border-red-500' : 'border-white/10 focus:border-primary/50'} rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary`} placeholder="Ex: 77 123 45 67" />
                  {errors.phone && <span className="text-red-500 text-xs mt-1">{errors.phone}</span>}
                </div>
              </div>
            </div>

            {/* Section 2: Livraison */}
            <div className="bg-[#1A1A1A] p-6 rounded-[2rem] border border-white/10 shadow-lg">
              <h3 className="text-xl font-sans font-bold text-white mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
                <MapPin className="w-5 h-5 text-primary" /> Adresse de livraison
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-white/60 mb-1">Ville / Région *</label>
                  <input type="text" name="city" value={formData.city} onChange={handleChange} className={`w-full bg-black/50 border ${errors.city ? 'border-red-500' : 'border-white/10 focus:border-primary/50'} rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary`} placeholder="Ex: Dakar, Thiès, Kolda..." />
                  {errors.city && <span className="text-red-500 text-xs mt-1">{errors.city}</span>}
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-1">Quartier *</label>
                  <input type="text" name="neighborhood" value={formData.neighborhood} onChange={handleChange} className={`w-full bg-black/50 border ${errors.neighborhood ? 'border-red-500' : 'border-white/10 focus:border-primary/50'} rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary`} placeholder="Ex: Parcelles Assainies Unité 4" />
                  {errors.neighborhood && <span className="text-red-500 text-xs mt-1">{errors.neighborhood}</span>}
                </div>
              </div>
            </div>

            {/* Section 4: Commentaires */}
            <div className="bg-[#1A1A1A] p-6 rounded-[2rem] border border-white/10 shadow-lg">
              <h3 className="text-xl font-sans font-bold text-white mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
                <FileText className="w-5 h-5 text-primary" /> Note pour le chef (Optionnel)
              </h3>
              
              <div>
                <textarea name="comments" value={formData.comments} onChange={handleChange} rows="2" className="w-full bg-black/50 border border-white/10 focus:border-primary/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Sans piment, sauce à part, etc..."></textarea>
              </div>
            </div>

          </div>

          {/* Right Column: Order Summary */}
          <div>
            <div className="bg-[#111] p-8 rounded-[2.5rem] border border-white/5 sticky top-32 shadow-2xl">
              <h3 className="text-2xl font-serif font-bold text-white mb-6 pb-6 border-b border-white/10">Récapitulatif</h3>
              
              <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar mb-6">
                {cart.map((item, index) => (
                  <div key={index} className="flex gap-4 items-center">
                    <img src={item.img} alt={item.name} className="w-16 h-16 object-cover rounded-xl border border-white/10" />
                    <div className="flex-1">
                      <h4 className="text-white font-medium text-sm line-clamp-1">{item.name}</h4>
                      <p className="text-white/60 text-xs">Quantité: {item.quantity}</p>
                    </div>
                    <div className="font-bold text-primary whitespace-nowrap text-sm">
                      {parseInt(item.price.replace(/\D/g, '')) * item.quantity} FCFA
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-white/10 pt-6 space-y-3">
                <div className="flex justify-between text-white/70">
                  <span>Sous-total</span>
                  <span>{total} FCFA</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Frais de livraison</span>
                  <span>À définir</span>
                </div>
                <div className="flex justify-between text-white text-xl font-bold pt-4 border-t border-white/10">
                  <span>Total estimé</span>
                  <span className="text-primary">{total} FCFA</span>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-[#0A0A0A] font-bold text-lg py-5 rounded-2xl mt-8 transition-transform hover:scale-105 active:scale-[0.98] shadow-lg shadow-primary/20 flex justify-center items-center gap-2"
              >
                <CheckCircle className="w-5 h-5" /> Valider ma commande
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
