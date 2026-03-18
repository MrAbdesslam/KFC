import React from 'react';
import { Facebook, Twitter, Youtube, Instagram, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-dark pt-12 text-white">
      {/* Top Section - Red Branding */}
      <div className="bg-primary py-8 rounded-t-[3rem] -mt-10 relative z-10">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          <div className="bg-white px-4 py-1 mb-6 md:mb-0">
            <span className="text-primary font-display text-4xl">KFC</span>
          </div>
          
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-12">
            <div className="flex items-center space-x-3 group">
               <div className="bg-white/20 p-2 rounded-full group-hover:bg-accent transition-colors">
                 <Phone size={20} className="text-white" />
               </div>
               <span className="font-display text-2xl tracking-widest text-white">444 3 555</span>
            </div>
            
            <div className="flex items-center space-x-4">
              {[Facebook, Twitter, Youtube, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="p-3 bg-white/10 rounded-full hover:bg-accent hover:text-dark transition-all duration-300">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 relative">
        {/* About */}
        <div>
          <h4 className="text-accent font-display text-xl mb-6">ABOUT US</h4>
          <ul className="space-y-3 font-body text-sm font-bold text-gray-300">
            <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Legal & Regulations</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">KFC Pricing Tool</a></li>
          </ul>
        </div>

        {/* Site Map */}
        <div>
          <h4 className="text-accent font-display text-xl mb-6">SITE MAP</h4>
          <ul className="space-y-3 font-body text-sm font-bold text-gray-300">
            <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Store Locator</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Nutrition Guide</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Corporate</a></li>
          </ul>
        </div>

        {/* Nutrition */}
        <div>
          <h4 className="text-accent font-display text-xl mb-6">NUTRITION</h4>
          <ul className="space-y-3 font-body text-sm font-bold text-gray-300">
            <li><a href="#" className="hover:text-primary transition-colors">Full Nutrition Guide</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Food Allergen Info</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Quality Standard</a></li>
          </ul>
        </div>

        {/* Colonel Illustration Placeholder */}
        <div className="hidden lg:flex items-end justify-center opacity-10 pointer-events-none absolute bottom-0 right-0 p-10 transform translate-x-1/4 scale-150">
           <div className="w-64 h-64 border-8 border-white rounded-full flex items-center justify-center p-8">
              <span className="text-white font-display text-9xl">KFC</span>
           </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/5 bg-black/40 py-6">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs font-body font-bold text-gray-400">
           <p>© 2024 KFC TURKEY. ALL RIGHTS RESERVED.</p>
           <p className="mt-2 md:mt-0">DESIGNED BY ANTIGRAVITY</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
