import React from 'react';
import { MapPin, Plus, Heart, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { menuItems } from '../data/menuData';

const OffersGrid = () => {
  const { addToCart } = useCart();
  
  // Selection of items for the offers grid
  const featuredItem = menuItems.find(i => i.id === 4); // Phenomenon Burger
  const cookieItem = menuItems.find(i => i.id === 8); // Cookies

  return (
    <section className="py-16 bg-cream" id="offers">
      <div className="container mx-auto px-4">
        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Card 1: Any Day Offers */}
          <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden">
             <div className="relative z-10">
               <span className="text-secondary font-display text-xl">ANY DAY OFFERS</span>
               <h3 className="text-dark text-3xl font-display mt-2 mb-4 leading-none">NEW PHENOMENON BURGER TASTE</h3>
               <div className="flex items-center space-x-2 text-primary font-display text-2xl mb-6">
                 <span>12.90 TL</span>
                 <span className="text-gray-medium line-through text-lg opacity-50">15.00 TL</span>
               </div>
               <button 
                onClick={() => addToCart(featuredItem)}
                className="btn-primary py-3 px-6 text-sm"
               >
                 ORDER NOW
               </button>
             </div>
             <img 
               src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80" 
               alt="Burger" 
               className="absolute -right-10 -bottom-10 w-48 h-48 object-contain transform rotate-12 group-hover:rotate-0 transition-transform duration-500"
             />
          </div>

          {/* Card 2: Cookies (Red BG) */}
          <div className="bg-primary rounded-3xl p-8 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden">
             <div className="relative z-10">
               <span className="text-accent font-display text-xl uppercase">OTHER FLAVORS</span>
               <h3 className="text-white text-3xl font-display mt-2 mb-4 leading-none">SAVE ROOM. WE MADE COOKIES</h3>
               <div className="flex items-center space-x-2 text-white font-display text-2xl mb-6">
                 <span>3.90 TL</span>
               </div>
               <button 
                onClick={() => addToCart(cookieItem)}
                className="btn-outline border-white text-white hover:bg-white hover:text-primary py-3 px-6 text-sm"
               >
                 GET THEM
               </button>
             </div>
             <img 
               src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80" 
               alt="Cookies" 
               className="absolute -right-4 -bottom-4 w-40 h-40 object-cover rounded-full transform group-hover:scale-110 transition-transform duration-500 border-4 border-white/20"
             />
          </div>

          {/* Card 3: Find Store */}
          <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 flex flex-col items-center justify-center text-center border-4 border-primary/5">
             <div className="bg-primary/10 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
               <MapPin size={48} className="text-primary" />
             </div>
             <h3 className="text-dark text-3xl font-display mb-2">FIND A KFC STORE NEAR YOU</h3>
             <p className="text-gray-medium font-body mb-6">Over 500 locations across the country</p>
             <button className="text-primary font-body font-bold hover:underline">VIEW MAP</button>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Wide Card: Master Chef */}
          <div className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 relative h-64 overflow-hidden">
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800&q=80" 
                alt="Chicken" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-dark/80 to-transparent"></div>
            </div>
            <div className="relative z-10 p-10 flex flex-col justify-center h-full">
               <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded w-fit mb-2">%100 REAL CHICKEN</span>
               <h3 className="text-white text-4xl font-display leading-tight max-w-xs">CRISPY AND FRESH CHICKEN MASTER CHEF</h3>
            </div>
          </div>

          {/* Light Card: Hope */}
          <div className="bg-[#E6F3F3] rounded-3xl p-8 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 flex items-center justify-between border-4 border-[#009688]/10">
             <div className="w-2/3">
               <div className="flex items-center space-x-2 mb-2">
                 <div className="bg-[#009688] text-white p-1 rounded">
                   <Heart size={16} fill="white" />
                 </div>
                 <span className="text-[#009688] font-display text-xl">addHOPE</span>
               </div>
               <h3 className="text-dark text-3xl font-display mb-4">DO YOU WANT TO BE A HOPE?</h3>
               <button className="text-primary font-body font-bold flex items-center group-hover:translate-x-2 transition-transform">
                 SEE MORE <ChevronRight size={18} className="ml-1" />
               </button>
             </div>
              <img 
                src="https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=200&q=80" 
                alt="Hope" 
                className="w-32 h-32 object-cover rounded-2xl transform group-hover:rotate-3 transition-transform"
              />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OffersGrid;
