import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const sceneries = [
  {
    id: 1,
    title: "VIRTUAL PRECISION",
    subtitle: "Master every movement with the Xenon Pro controller series.",
    image: '/Gamepads/indra-projects-uT7gaBW46Z8-unsplash.jpg',
    tag: "GAMEPADS"
  },
  {
    id: 2,
    title: "SONIC IMMERSION",
    subtitle: "Next-generation spatial audio for the competitive vanguard.",
    image: '/Gaming Headsets/ella-don-WB7LxMaqW-c-unsplash.jpg',
    tag: "HEADSETS"
  },
  {
    id: 3,
    title: "ACOUSTIC PURITY",
    subtitle: "Planar magnetic technology meets ergonomic industrial design.",
    image: '/Headphones/rezwan-ahmed-C1uFlpNdQh0-unsplash.jpg',
    tag: "HEADPHONES"
  }
];

// FIX: moved `sceneries` outside the component so the array reference is
// stable across renders — the useEffect dependency no longer triggers on
// every render and no re-render recreates the interval unnecessarily.

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  // FIX: replaced the broken `setPage` prop call with useNavigate.
  // The old code crashed at runtime because HomePage never passed setPage.
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => prev === sceneries.length - 1 ? 0 : prev + 1);
    }, 5000);
    return () => clearInterval(timer);
  }, []); // stable — sceneries is now module-level

  return (
    <section className="relative w-full h-[85vh] md:h-screen bg-[#0c0c0e] overflow-hidden text-white">

      {/* Slides */}
      {sceneries.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${currentSlide === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center brightness-[0.75]"
          />
        </div>
      ))}

      {/* Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0e] via-black/20 to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent z-20 pointer-events-none" />

      {/* Dot indicators */}
      <div className="absolute top-28 right-8 z-30 flex flex-col items-end gap-2">
        {sceneries.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`rounded-full transition-all duration-300 ${currentSlide === index
              ? 'w-6 h-1.5 bg-cyan-400'
              : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/60'
              }`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-30 flex flex-col justify-end px-6 pb-20 md:px-16 md:pb-28 max-w-7xl mx-auto w-full">

        <span
          key={`tag-${currentSlide}`}
          className="text-cyan-400 text-[9px] font-black tracking-[0.5em] uppercase mb-3 block animate-in fade-in duration-700"
        >
          {sceneries[currentSlide].tag}
        </span>

        <h1
          key={`title-${currentSlide}`}
          className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700"
        >
          {sceneries[currentSlide].title}
        </h1>

        <div
          key={`sub-${currentSlide}`}
          className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150"
        >
          <p className="text-zinc-300 text-sm md:text-base max-w-lg mb-8 tracking-tight">
            {sceneries[currentSlide].subtitle}
          </p>
          {/* FIX: navigate('/archive') instead of setPage('catalog') */}
          <button
            onClick={() => navigate('/shop')}
            className="px-10 py-4 bg-white text-black text-[11px] font-black uppercase tracking-[0.4em] hover:bg-cyan-500 transition-colors"
          >
            Shop the Collection
          </button>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;