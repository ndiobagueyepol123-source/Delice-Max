import React, { useEffect } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cart, 
  updateQuantity, 
  removeFromCart, 
  clearCart, 
  total,
  onCheckout 
}) {
  
  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>
      
      {/* Drawer */}
      <div className="relative w-full max-w-md bg-[#0a0a0a] border-l border-white/10 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#111]">
          <h2 className="text-xl font-serif font-bold text-white flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            Votre Panier
          </h2>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
              <ShoppingBag className="w-16 h-16 mb-4 text-white/20" />
              <p className="text-lg font-sans text-white">Votre panier est vide</p>
              <p className="text-sm text-white/60 mt-2">Découvrez nos délices et remplissez-le !</p>
            </div>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="flex gap-4 bg-[#1A1A1A] p-3 rounded-2xl border border-white/5 group transition-colors hover:border-white/10">
                <img src={item.img} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
                
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <h4 className="text-white font-medium text-sm font-sans line-clamp-2 pr-2">{item.name}</h4>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-white/40 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="font-bold text-primary font-mono text-sm">
                      {item.price}
                    </div>
                    
                    <div className="flex items-center gap-3 bg-black/50 rounded-lg p-1 border border-white/5">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-6 h-6 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-white text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-6 h-6 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-[#111] space-y-4">
            <div className="flex justify-between items-center text-white/70 text-sm">
              <span>Sous-total</span>
              <span className="font-mono">{total} FCFA</span>
            </div>
            <div className="flex justify-between items-center text-white text-lg font-bold">
              <span>Total</span>
              <span className="text-primary font-mono">{total} FCFA</span>
            </div>
            
            <button 
              onClick={() => {
                onClose();
                onCheckout();
              }}
              className="w-full bg-primary hover:bg-primary/90 text-[#0A0A0A] font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-105 active:scale-[0.98] shadow-lg shadow-primary/20"
            >
              Commander <ArrowRight className="w-5 h-5" />
            </button>
            
            <button 
              onClick={() => clearCart()}
              className="w-full text-center text-white/40 hover:text-red-500 text-xs mt-2 transition-colors font-medium"
            >
              Vider le panier
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
