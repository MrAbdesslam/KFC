import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: "BARGAIN BUCKET MENU CAMPAIGN",
    subtitle: "Crispy chicken, hot wings, and golden fries in one bucket.",
    image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800&q=80",
    price: "19.50",
    bgColor: "bg-primary"
  },
  {
    id: 2,
    title: "ZINGER BOX MEAL IS BACK",
    subtitle: "Experience the legendary spice that defined a generation.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    price: "12.90",
    bgColor: "bg-primary"
  },
  {
    id: 3,
    title: "NEW PHENOMENON BURGER",
    subtitle: "Double the fillet, double the crunch, double the taste.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=800&q=80",
    price: "8.50",
    bgColor: "bg-primary"
  }
];

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden bg-primary pt-20">
      {/* Organic Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary opacity-20 rounded-l-full transform translate-x-1/4 scale-150 animate-pulse transition-all duration-1000"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent opacity-10 rounded-full animate-float"></div>

      <div className="container mx-auto px-4 h-full relative z-10">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 flex flex-col md:flex-row items-center justify-between transition-opacity duration-1000 px-4 pt-10 md:pt-0 ${index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            {/* Left Content */}
            <div className={`md:w-1/2 text-center md:text-left transition-all duration-700 delay-300 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h1 className="text-white text-5xl md:text-7xl font-display mb-6 leading-tight">
                {slide.title}
              </h1>
              <p className="text-white/90 text-lg md:text-xl font-body mb-8 max-w-lg mx-auto md:mx-0">
                {slide.subtitle}
              </p>
              <button 
                onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline border-white text-white hover:bg-white hover:text-primary px-10 py-4 text-xl"
              >
                ORDER NOW
              </button>
            </div>

            {/* Right Image */}
            <div className={`md:w-1/2 relative mt-12 md:mt-0 transition-all duration-1000 delay-500 transform ${index === currentSlide ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
              <div className="relative group">
                {/* Floating Animations */}
                <div className="absolute -top-10 -right-10 animate-float opacity-50 hidden md:block">
                   <svg width="60" height="60" viewBox="0 0 60 60" fill="white">
                     <path d="M0,30 L60,30 M30,0 L30,60" stroke="white" strokeWidth="2" />
                     <path d="M15,15 L45,45 M45,15 L15,45" stroke="white" strokeWidth="2" />
                   </svg>
                </div>
                
                <img 
                  src={slide.image} 
                  alt={slide.title}
                  className="w-full max-w-md mx-auto rounded-3xl shadow-2xl animate-float"
                  style={{ animationDuration: '4s' }}
                />
                
                {/* Price Badge */}
                <div className="absolute -bottom-6 -right-6 md:right-0 bg-accent w-32 h-32 rounded-full flex flex-col items-center justify-center border-4 border-white shadow-xl transform rotate-12 animate-pulse transition-all">
                  <span className="text-dark font-body text-sm font-bold">Only</span>
                  <span className="text-dark font-display text-4xl leading-none">{slide.price}</span>
                  <span className="text-dark font-display text-xl leading-none">TL</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="absolute bottom-10 left-10 flex space-x-4 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-accent w-8' : 'bg-white/50'}`}
          />
        ))}
      </div>
      
      <div className="absolute bottom-10 right-10 flex space-x-4 z-20">
        <button onClick={prevSlide} className="p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors">
          <ChevronLeft size={24} />
        </button>
        <button onClick={nextSlide} className="p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors">
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
};

export default HeroBanner;
