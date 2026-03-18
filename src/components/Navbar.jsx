import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['ABOUT US', 'FIND US', 'ALL CAMPAIGNS'];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-primary shadow-lg py-2' : 'bg-primary py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <div className="bg-white px-3 py-1 mr-2 flex flex-col items-center justify-center">
             <span className="text-primary font-display text-2xl leading-none">KFC</span>
          </div>
          <div className="hidden md:flex space-x-8 ml-10">
            {navLinks.map((link) => (
              <a key={link} href="#" className="text-white font-body font-bold text-sm tracking-widest hover:text-accent transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-6">
          <button className="text-white hover:text-accent transition-colors">
            <User size={24} />
          </button>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="text-white hover:text-accent transition-colors relative"
          >
            <ShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-dark text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-primary">
                {totalItems}
              </span>
            )}
          </button>
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-primary transition-all duration-300 border-t border-secondary overflow-hidden ${isMobileMenuOpen ? 'max-h-64 py-4 shadow-xl' : 'max-h-0'}`}>
        <div className="flex flex-col items-center space-y-4">
          {navLinks.map((link) => (
            <a key={link} href="#" className="text-white font-body font-bold text-lg tracking-widest hover:text-accent transition-colors">
              {link}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
