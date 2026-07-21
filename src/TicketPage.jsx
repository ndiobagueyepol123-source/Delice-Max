import React from 'react';
import { ArrowLeft, Printer, MessageCircle, MapPin, Phone, User, Clock, FileText } from 'lucide-react';

export default function TicketPage({ order, onReturn }) {
  
  const generateWhatsAppMessage = () => {
    let msg = `══════════════════════\n`;
    msg += `🧾 COMMANDE DELICE MAX\n`;
    msg += `══════════════════════\n`;
    msg += `Commande N° ${order.id}\n`;
    msg += `Date de création: ${order.dateCreated}\n\n`;
    
    msg += `👤 CLIENT\n`;
    msg += `Nom: ${order.customer.name}\n`;
    msg += `Téléphone: ${order.customer.phone}\n`;
    msg += `Lieu: ${order.customer.neighborhood}, ${order.customer.city}\n`;
    msg += `══════════════════════\n`;
    
    msg += `🛒 PRODUITS\n`;
    order.items.forEach(item => {
      msg += `▪ ${item.name}\n`;
      msg += `  Qté : ${item.quantity}\n`;
      msg += `  Prix unitaire : ${item.price}\n`;
    });
    msg += `══════════════════════\n`;
    
    msg += `💰 TOTAL\n`;
    msg += `${order.total} FCFA\n`;
    msg += `══════════════════════\n`;
    
    if (order.customer.comments) {
      msg += `📝 NOTES\n`;
      msg += `${order.customer.comments}\n`;
      msg += `══════════════════════\n`;
    }
    msg += `Merci pour votre confiance !`;
    
    return encodeURIComponent(msg);
  };

  const handleWhatsApp = () => {
    const phoneNumber = '221775065775'; 
    window.open(`https://wa.me/${phoneNumber}?text=${generateWhatsAppMessage()}`, '_blank');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-background flex flex-col items-center animate-in fade-in zoom-in-95 duration-500">
      <div className="w-full max-w-2xl mb-6 flex justify-between items-center print:hidden">
        <button onClick={onReturn} className="text-white/60 hover:text-primary transition-colors flex items-center gap-2 font-medium">
          <ArrowLeft className="w-5 h-5" /> Retour à l'accueil
        </button>
        <button onClick={handlePrint} className="bg-[#1A1A1A] hover:bg-white/10 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-colors border border-white/10">
          <Printer className="w-4 h-4" /> Imprimer
        </button>
      </div>

      {/* TICKET CONTAINER */}
      <div className="bg-white text-black w-full max-w-2xl rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden print:shadow-none print:p-0">
        
        {/* Ticket Header */}
        <div className="flex flex-col items-center mb-8 border-b-2 border-dashed border-gray-300 pb-8">
          <div className="w-32 h-auto mb-4 text-black">
             {/* Simple Logo Placeholder since we can't easily import LogoSVG from App without circular deps */}
             <h2 className="text-3xl font-serif font-black text-center tracking-tighter">
               DELICE <span className="text-primary">MAX</span>
             </h2>
          </div>
          <h1 className="text-2xl font-mono font-bold tracking-widest text-gray-800">TICKET DE COMMANDE</h1>
          <p className="font-mono text-gray-500 mt-2 text-sm">{order.id}</p>
          <p className="font-mono text-gray-400 text-xs mt-1">{order.dateCreated}</p>
        </div>

        {/* Client Info */}
        <div className="mb-8 font-mono text-sm space-y-2">
          <h3 className="font-bold text-gray-800 text-base mb-3 flex items-center gap-2"><User className="w-4 h-4" /> CLIENT</h3>
          <p className="grid grid-cols-[100px_1fr]"><span className="text-gray-500">Nom:</span> <strong>{order.customer.name}</strong></p>
          <p className="grid grid-cols-[100px_1fr]"><span className="text-gray-500">Téléphone:</span> <strong>{order.customer.phone}</strong></p>
          <p className="grid grid-cols-[100px_1fr]"><span className="text-gray-500">Lieu:</span> <strong>{order.customer.neighborhood}, {order.customer.city}</strong></p>
        </div>

        {/* Products */}
        <div className="mb-8 border-t-2 border-dashed border-gray-300 pt-8">
          <h3 className="font-bold text-gray-800 text-base mb-4 font-mono">PRODUITS</h3>
          <div className="space-y-4">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex gap-4 items-center">
                <img src={item.img} alt={item.name} className="w-16 h-16 object-cover rounded-lg shadow-sm" />
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800 leading-tight">{item.name}</h4>
                  <p className="text-gray-500 text-sm font-mono">Qté: {item.quantity} x {item.price}</p>
                </div>
                <div className="font-mono font-bold text-gray-800">
                  {parseInt(item.price.replace(/\D/g, '')) * item.quantity} FCFA
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Total */}
        <div className="border-t-2 border-b-2 border-dashed border-gray-300 py-6 mb-8 flex justify-between items-center bg-gray-50 px-4 rounded-xl">
          <span className="font-mono font-bold text-xl text-gray-800">TOTAL</span>
          <span className="font-mono font-black text-2xl text-primary">{order.total} FCFA</span>
        </div>

        {/* Delivery Details */}
        {order.customer.comments && (
          <div className="font-mono text-sm space-y-2 mb-8 border-t-2 border-dashed border-gray-300 pt-8">
            <h3 className="font-bold text-gray-800 text-base mb-3 flex items-center gap-2"><FileText className="w-4 h-4" /> NOTES</h3>
            <p className="italic text-primary">"{order.customer.comments}"</p>
          </div>
        )}

        <div className="text-center font-mono text-gray-400 text-xs mt-12 pb-4">
          <p>Merci pour votre confiance !</p>
          <p>Délices Max - L'excellence à chaque bouchée.</p>
        </div>
      </div>

      {/* WhatsApp Button */}
      <div className="w-full max-w-2xl mt-8 print:hidden">
        <button 
          onClick={handleWhatsApp}
          className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xl py-6 rounded-2xl transition-transform hover:scale-105 active:scale-[0.98] shadow-lg shadow-[#25D366]/30 flex justify-center items-center gap-3"
        >
          <MessageCircle className="w-8 h-8" />
          Envoyer la commande sur WhatsApp
        </button>
      </div>

    </div>
  );
}
