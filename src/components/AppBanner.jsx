import React from 'react';
import { Apple, Play as GooglePlay } from 'lucide-react';

const AppBanner = () => {
  return (
    <section className="bg-accent py-16 overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary opacity-20 rounded-full -ml-24 -mb-24 animate-float"></div>

      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between relative z-10">
        {/* Mockup */}
        <div className="md:w-1/2 mb-12 md:mb-0 transform hover:scale-105 transition-transform duration-500">
           <div className="relative mx-auto w-64 h-[500px] bg-dark rounded-[3rem] border-8 border-dark shadow-2xl overflow-hidden ring-4 ring-white/20">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-dark rounded-b-xl z-20"></div>
              <div className="absolute inset-0 bg-primary p-4 flex flex-col items-center justify-center text-center">
                 <div className="bg-white p-3 rounded-xl mb-4 shadow-lg">
                    <span className="text-primary font-display text-4xl">KFC</span>
                 </div>
                 <h4 className="text-white text-2xl font-display mb-2">ORDER NOW</h4>
                 <p className="text-white/80 text-sm font-body">Get exclusive offers only on the app!</p>
                 <div className="mt-8 grid grid-cols-2 gap-2 w-full">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="bg-white/10 h-16 rounded-lg animate-pulse"></div>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-white text-5xl md:text-6xl font-display mb-6 leading-tight drop-shadow-md">
            NOW WITH YOUR FAVORITE KFC MOBILE APPLICATION IN YOUR POCKET
          </h2>
          <p className="text-dark/80 text-lg font-body mb-10 max-w-md mx-auto md:mx-0 font-bold">
            Download the app and start earning points with every order. Crispy deals are just a tap away!
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="flex items-center space-x-3 bg-dark text-white px-8 py-3 rounded-full hover:bg-black transition-all hover:-translate-y-1 shadow-lg group">
              <Apple size={28} />
              <div className="text-left">
                <div className="text-[10px] opacity-60 font-body">Download on the</div>
                <div className="text-lg font-bold leading-tight">App Store</div>
              </div>
            </button>
            <button className="flex items-center space-x-3 bg-dark text-white px-8 py-3 rounded-full hover:bg-black transition-all hover:-translate-y-1 shadow-lg group">
              <GooglePlay size={28} />
              <div className="text-left">
                <div className="text-[10px] opacity-60 font-body">GET IT ON</div>
                <div className="text-lg font-bold leading-tight">Google Play</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppBanner;
