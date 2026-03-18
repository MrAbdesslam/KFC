import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { categories } from '../data/menuData';

const MenuCategories = ({ activeCategory, setActiveCategory }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white border-b border-gray-100 sticky top-[64px] md:top-[72px] z-40 py-4 shadow-sm">
      <div className="container mx-auto px-4 relative">
        <div className="flex flex-col items-center mb-4">
          <span className="bg-accent text-dark px-6 py-1 rounded-full font-body font-bold text-xs mb-1">MENUS</span>
          <h2 className="text-dark text-3xl font-display">DISCOVER FLAVORS</h2>
        </div>

        <div className="relative group">
          {/* Scroll Buttons */}
          <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 text-primary border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div 
            ref={scrollRef}
            className="flex items-center space-x-8 overflow-x-auto hide-scrollbar scroll-smooth px-8"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex flex-col items-center min-w-fit group/item pb-2 relative transition-all duration-300 ${activeCategory === category ? 'text-primary scale-110' : 'text-gray-medium grayscale hover:grayscale-0'}`}
              >
                <div className={`w-16 h-16 rounded-full overflow-hidden mb-2 border-2 transition-all duration-300 ${activeCategory === category ? 'border-primary ring-4 ring-primary/10' : 'border-transparent'}`}>
                  <img 
                    src={`https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?w=100&q=80&cat=${category}`} 
                    alt={category}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className={`font-body font-bold text-xs uppercase tracking-tighter whitespace-nowrap transition-all ${activeCategory === category ? 'text-primary' : 'text-gray-medium'}`}>
                  {category}
                </span>
                
                {activeCategory === category && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-full animate-fade-in"></div>
                )}
              </button>
            ))}
          </div>

          <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 text-primary border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuCategories;
