import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import MenuCategories from './components/MenuCategories';
import OffersGrid from './components/OffersGrid';
import AppBanner from './components/AppBanner';
import SocialSection from './components/SocialSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { CartProvider, useCart } from './context/CartContext';
import { menuItems } from './data/menuData';

const MenuSection = ({ activeCategory, setActiveCategory }) => {
  const { addToCart } = useCart();
  
  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  return (
    <section className="py-20 bg-white" id="menu">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b-4 border-primary pb-4">
          <h2 className="text-5xl font-display text-dark">{activeCategory.toUpperCase()}</h2>
          <p className="text-gray-medium font-body font-bold mt-2 md:mt-0">{filteredItems.length} ITEMS FOUND</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-3xl border border-gray-100 p-4 shadow-md hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 flex flex-col h-full"
            >
              <div className="relative h-48 mb-4 rounded-2xl overflow-hidden bg-gray-50">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {item.badge && (
                  <span className={`absolute top-4 left-4 ${item.badgeColor === 'red' ? 'bg-primary' : item.badgeColor === 'gold' ? 'bg-accent' : 'bg-blue-500'} text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg`}>
                    {item.badge}
                  </span>
                )}
              </div>
              
              <div className="flex-1">
                <h3 className="text-dark font-body font-bold text-lg mb-2 group-hover:text-primary transition-colors">{item.name}</h3>
                <p className="text-gray-medium text-xs font-body mb-4 line-clamp-2">{item.description}</p>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
                <div className="flex flex-col">
                  <span className="text-primary font-display text-2xl">{item.price.toFixed(2)} TL</span>
                  <span className="text-gray-300 line-through text-xs font-body">{item.originalPrice.toFixed(2)} TL</span>
                </div>
                <button 
                  onClick={() => addToCart(item)}
                  className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:bg-secondary hover:scale-110 active:scale-90 transition-all shadow-lg"
                >
                  <Plus size={24} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AppContent = () => {
  const [activeCategory, setActiveCategory] = useState("Buckets");

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroBanner />
        <MenuCategories activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        <MenuSection activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        <OffersGrid />
        <AppBanner />
        <SocialSection />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
};

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
