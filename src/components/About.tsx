import React from 'react';
import { CAFE_INFO } from '../data';

export const About: React.FC = () => {
  const highlights = [
    {
      icon: 'auto_awesome',
      title: 'Premium Ambience',
      desc: 'Meticulously designed for luxury comfort.'
    },
    {
      icon: 'photo_camera',
      title: 'Instagram-Worthy',
      desc: 'Every corner is a picture-perfect spot.'
    },
    {
      icon: 'restaurant_menu',
      title: 'Culinary Art',
      desc: 'Authentic flavors crafted daily with care.'
    },
    {
      icon: 'verified',
      title: 'Top Rated',
      desc: 'Highly recommended lifestyle destination.'
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative overflow-hidden bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div data-aos="fade-right" data-aos-duration="1000" className="relative mx-auto max-w-md lg:max-w-none w-full">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80" 
                alt="Snackyaard Cafe Interior" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Floating Glass Editorial Badge */}
            <div className="glass-card absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 p-6 sm:p-8 rounded-2xl hidden sm:block max-w-xs shadow-xl animate-bounce duration-[3000ms]">
              <p className="font-display text-lg sm:text-xl text-neutral-900 mb-2 italic font-semibold">
                "A curated, editorial culinary experience."
              </p>
              <p className="text-[11px] font-bold tracking-[0.15em] text-neutral-500 uppercase">
                Est. {CAFE_INFO.established}
              </p>
            </div>
          </div>

          {/* Content Column */}
          <div data-aos="fade-left" data-aos-duration="1000" className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 text-amber-900 font-bold text-xs uppercase tracking-[0.2em]">
              <span className="w-2 h-2 rounded-full bg-amber-600"></span>
              Our Story
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-neutral-900">
              Welcome to {CAFE_INFO.name}
            </h2>

            <p className="text-neutral-600 text-lg sm:text-xl leading-relaxed font-normal">
              {CAFE_INFO.story}
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-neutral-200/60">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white transition-colors">
                  <span className="material-symbols-outlined text-amber-700 bg-amber-50 p-3 rounded-2xl shadow-sm text-2xl">
                    {item.icon}
                  </span>
                  <div>
                    <h3 className="font-bold text-neutral-900 text-base mb-1">{item.title}</h3>
                    <p className="text-neutral-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
