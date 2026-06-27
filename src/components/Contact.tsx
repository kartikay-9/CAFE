import React from 'react';
import { CAFE_INFO } from '../data';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-28 relative bg-white/70 backdrop-blur-sm overflow-hidden border-t border-neutral-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div data-aos="fade-right" className="space-y-8">
            <div>
              <span className="text-amber-800 font-bold text-xs tracking-[0.25em] uppercase mb-3 block">
                Sanctuary Waiting
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
                Find Your Comfort at {CAFE_INFO.name}
              </h2>
            </div>

            <div className="space-y-6 text-neutral-700 text-lg">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-amber-700 bg-amber-50 p-3 rounded-2xl text-2xl shadow-sm flex-shrink-0">
                  location_on
                </span>
                <p className="leading-relaxed pt-1.5">{CAFE_INFO.address}</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-amber-700 bg-amber-50 p-3 rounded-2xl text-2xl shadow-sm flex-shrink-0">
                  call
                </span>
                <a href={`tel:${CAFE_INFO.phone}`} className="hover:text-amber-800 font-medium pt-0.5">
                  {CAFE_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-amber-700 bg-amber-50 p-3 rounded-2xl text-2xl shadow-sm flex-shrink-0">
                  schedule
                </span>
                <p className="pt-0.5 font-medium">{CAFE_INFO.hours}</p>
              </div>
            </div>

            {/* Actions Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">

              <a 
                href={`tel:${CAFE_INFO.phone}`} 
                className="bg-amber-700 text-white px-8 py-4 rounded-full font-medium text-sm hover:bg-amber-600 active:scale-95 transition-all shadow-md flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">phone</span>
                Call Now
              </a>

              <a 
                href="https://wa.me/919350991531" 
                target="_blank" 
                rel="noreferrer"
                className="border-2 border-neutral-900 text-neutral-900 px-8 py-3.5 rounded-full font-medium text-sm hover:bg-neutral-900 hover:text-white transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">chat</span>
                WhatsApp
              </a>
            </div>
          </div>

          {/* Right Column - Styled Editorial Map Card */}
          <div data-aos="fade-left" className="relative">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-neutral-100 space-y-6 relative overflow-hidden group">
              {/* Fake Map Frame */}
              <div className="aspect-video sm:aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 relative flex items-center justify-center border border-neutral-200">
                <img 
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80"
                  alt="Ambala City Map View"
                  className="w-full h-full object-cover opacity-80 filter contrast-125 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-neutral-900/10 backdrop-blur-[1px]"></div>
                
                {/* Center Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center animate-bounce duration-1000">
                  <div className="bg-amber-600 text-white p-3 rounded-full shadow-2xl border-2 border-white">
                    <span className="material-symbols-outlined text-2xl">storefront</span>
                  </div>
                  <div className="bg-neutral-900 text-white text-xs font-bold px-3 py-1 rounded-full shadow mt-1">
                    Snackyaard Café
                  </div>
                </div>
              </div>

              {/* Card Footer Info */}
              <div className="flex justify-between items-center pt-2">
                <div>
                  <p className="font-display font-bold text-2xl text-neutral-900">5.0 Star Rating</p>
                  <p className="text-sm text-neutral-500">Model Town, Ambala Hub</p>
                </div>
                <a 
                  href="https://maps.google.com/?q=Club+Market+Model+Town+Ambala" 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-neutral-100 hover:bg-amber-100 hover:text-amber-900 text-neutral-800 p-3.5 rounded-2xl transition-colors flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider"
                >
                  <span>Directions</span>
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
