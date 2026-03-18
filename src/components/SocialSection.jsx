import React from 'react';
import { Twitter, Instagram, Play, Youtube } from 'lucide-react';

const SocialSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Left: Social */}
          <div className="space-y-10">
            <div className="inline-block">
              <h2 className="text-dark text-4xl font-display">SOCIAL</h2>
              <div className="h-1 w-full bg-accent rounded-full mt-1"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Twitter Card */}
              <div className="bg-white border boundary-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border-l-4 border-l-blue-400">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Twitter size={20} className="text-blue-400" />
                    <span className="font-bold font-body text-sm text-dark">@KFC_Global</span>
                  </div>
                  <span className="text-gray-medium text-xs">2h ago</span>
                </div>
                <p className="text-gray-medium font-body text-sm leading-relaxed mb-4">
                  The secret recipe is safe... but the taste is out! 🍗 Don't miss our latest bucket deals! #KFC #FriedChicken
                </p>
                <div className="flex items-center space-x-4 text-gray-medium">
                   <div className="flex items-center space-x-1 text-xs"><span>1.2k Likes</span></div>
                </div>
              </div>

              {/* Instagram Card */}
              <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                <div className="relative h-40">
                  <img 
                    src="https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?w=400&q=80" 
                    alt="Instagram" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 text-white">
                    <Instagram size={20} />
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-dark font-body text-xs font-bold truncate">Golden, crispy, perfection. 🍗✨</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center space-x-2">
              <div className="w-8 h-1 bg-primary rounded-full"></div>
              <div className="w-2 h-1 bg-gray-200 rounded-full"></div>
              <div className="w-2 h-1 bg-gray-200 rounded-full"></div>
            </div>
          </div>

          {/* Right: Videos */}
          <div className="space-y-10">
            <div className="inline-block">
              <h2 className="text-dark text-4xl font-display">VIDEOS</h2>
              <div className="h-1 w-full bg-accent rounded-full mt-1"></div>
            </div>

            <div className="relative group rounded-3xl overflow-hidden shadow-2xl aspect-video bg-dark">
               <img 
                 src="https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800&q=80" 
                 alt="Video Thumbnail" 
                 className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                  <button className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform mb-6 ring-4 ring-white/30">
                    <Play size={40} fill="white" className="ml-2" />
                  </button>
                  <h3 className="text-white text-3xl font-display mb-2 drop-shadow-lg">GET THE ZINGER TODAY, BEFORE IT GOES TO SPACE.</h3>
                  <div className="flex items-center space-x-2 text-accent">
                    <Youtube size={20} />
                    <span className="font-body font-bold text-sm tracking-widest">WATCH ON YOUTUBE</span>
                  </div>
               </div>
            </div>

            <div className="flex justify-center space-x-2">
              <div className="w-8 h-1 bg-primary rounded-full"></div>
              <div className="w-2 h-1 bg-gray-200 rounded-full"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SocialSection;
