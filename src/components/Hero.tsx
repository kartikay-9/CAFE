import React from 'react';
import { CAFE_INFO, GALLERY_ITEMS } from '../data';

export const Hero: React.FC = () => {
  return (
    <header className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Zoom effect */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center scale-105 transition-transform duration-[10000ms] hover:scale-100"
          style={{
            backgroundImage: `url('${GALLERY_ITEMS[0].image}')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-neutral-900/60" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 max-w-5xl mx-auto flex flex-col items-center">
        <span
          data-aos="fade-down"
          data-aos-duration="800"
          className="text-amber-300 font-bold tracking-[0.25em] text-xs sm:text-sm uppercase mb-3 px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/10"
        >
          Artisanal Sanctuary
        </span>

        <h1
          data-aos="zoom-in"
          data-aos-duration="1000"
          className="font-display text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight mb-4 drop-shadow-md"
        >
          {CAFE_INFO.name.toUpperCase()}
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="font-display text-xl sm:text-2xl md:text-3xl mb-12 italic text-neutral-200 font-light"
        >
          "{CAFE_INFO.tagline}"
        </p>

        {/* Feature Grid */}
        <div
          data-aos="fade-up"
          data-aos-delay="400"
          className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10 w-full max-w-3xl mx-auto mb-12 py-6 px-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 shadow-xl"
        >
          <div className="flex flex-col items-center gap-2 group">
            <span className="material-symbols-outlined text-3xl sm:text-4xl text-amber-400 group-hover:scale-110 transition-transform">restaurant</span>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-neutral-200">Authentic Chinese</span>
          </div>

          <div className="flex flex-col items-center gap-2 group">
            <span className="material-symbols-outlined text-3xl sm:text-4xl text-amber-400 group-hover:scale-110 transition-transform">local_cafe</span>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-neutral-200">Premium Café</span>
          </div>

          <div className="flex flex-col items-center gap-2 group">
            <span className="material-symbols-outlined text-3xl sm:text-4xl text-amber-400 group-hover:scale-110 transition-transform">skillet</span>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-neutral-200">Freshly Crafted</span>
          </div>

          <div className="flex flex-col items-center gap-2 group">
            <span className="material-symbols-outlined text-3xl sm:text-4xl text-amber-400 group-hover:scale-110 transition-transform">palette</span>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-neutral-200">Modern Aesthetic</span>
          </div>
        </div>

        {/* CTA */}
        <div data-aos="fade-up" data-aos-delay="600">
          <a
            href="#menu"
            className="inline-flex items-center gap-3 bg-amber-700 hover:bg-amber-600 text-white px-8 sm:px-10 py-4 rounded-full font-medium text-base sm:text-lg shadow-lg hover:shadow-amber-700/30 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span>Explore Menu</span>
            <span className="material-symbols-outlined animate-bounce">arrow_downward</span>
          </a>
        </div>
      </div>
    </header>
  );
};
