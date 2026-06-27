import React from 'react';
import { GALLERY_ITEMS } from '../data';

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 md:py-28 bg-white/40 backdrop-blur-sm relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up" className="text-center mb-16">
          <span className="text-amber-800 font-bold text-xs tracking-[0.2em] uppercase mb-3 block">
            Capturing Moments
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900">
            Visual Journey
          </h2>
          <p className="text-neutral-500 mt-4 max-w-xl mx-auto text-base">
            Take a peek inside our architectural lounge, cozy seating booths, and handcrafted culinary art.
          </p>
        </div>

        {/* Masonry-style Bento Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Item 1 - Tall/Wide */}
          <div 
            data-aos="zoom-in"
            data-aos-duration="800"
            className="md:col-span-2 relative group overflow-hidden rounded-3xl shadow-md aspect-video md:aspect-auto bg-neutral-200 min-h-[300px]"
          >
            <img 
              src={GALLERY_ITEMS[0].image} 
              alt={GALLERY_ITEMS[0].alt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
              <p className="text-white font-display text-xl sm:text-2xl font-semibold translate-y-4 group-hover:translate-y-0 transition-transform">
                Warm Minimalist Interior
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div 
            data-aos="zoom-in"
            data-aos-delay="150"
            data-aos-duration="800"
            className="relative group overflow-hidden rounded-3xl shadow-md aspect-square bg-neutral-200"
          >
            <img 
              src={GALLERY_ITEMS[1].image} 
              alt={GALLERY_ITEMS[1].alt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <p className="text-white font-display text-lg font-semibold translate-y-4 group-hover:translate-y-0 transition-transform">
                Artisanal Plating
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div 
            data-aos="zoom-in"
            data-aos-delay="300"
            data-aos-duration="800"
            className="relative group overflow-hidden rounded-3xl shadow-md aspect-square bg-neutral-200"
          >
            <img 
              src={GALLERY_ITEMS[2].image} 
              alt={GALLERY_ITEMS[2].alt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <p className="text-white font-display text-lg font-semibold translate-y-4 group-hover:translate-y-0 transition-transform">
                Barista Craftsmanship
              </p>
            </div>
          </div>

          {/* Item 4 */}
          <div 
            data-aos="zoom-in"
            data-aos-delay="450"
            data-aos-duration="800"
            className="relative group overflow-hidden rounded-3xl shadow-md aspect-square bg-neutral-200"
          >
            <img 
              src={GALLERY_ITEMS[3].image} 
              alt={GALLERY_ITEMS[3].alt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <p className="text-white font-display text-lg font-semibold translate-y-4 group-hover:translate-y-0 transition-transform">
                Shared Table Platters
              </p>
            </div>
          </div>

          {/* Item 5 */}
          <div 
            data-aos="zoom-in"
            data-aos-delay="600"
            data-aos-duration="800"
            className="relative group overflow-hidden rounded-3xl shadow-md aspect-square bg-neutral-200"
          >
            <img 
              src={GALLERY_ITEMS[4].image} 
              alt={GALLERY_ITEMS[4].alt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <p className="text-white font-display text-lg font-semibold translate-y-4 group-hover:translate-y-0 transition-transform">
                Bespoke Lighting Aesthetics
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
