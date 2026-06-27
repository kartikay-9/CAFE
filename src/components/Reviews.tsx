import React from 'react';
import { REVIEWS } from '../data';

export const Reviews: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-neutral-900 text-white relative overflow-hidden">
      {/* Background glow decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-amber-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div data-aos="fade-up" className="text-center mb-16">
          <span className="text-amber-400 font-bold text-xs tracking-[0.25em] uppercase mb-3 block">
            Love Letters
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Guest Experiences
          </h2>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {REVIEWS.map((rev, idx) => (
            <div
              key={rev.id}
              data-aos="fade-up"
              data-aos-delay={idx * 150}
              className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-10 flex flex-col justify-between hover:bg-white/10 hover:border-amber-500/30 transition-all duration-300 shadow-2xl ${
                idx === 1 ? 'md:-translate-y-4' : ''
              }`}
            >
              <div>
                {/* 5 Stars */}
                <div className="flex gap-1 mb-6 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-xl">star</span>
                  ))}
                </div>

                <p className="font-display text-lg sm:text-xl text-neutral-200 mb-8 italic leading-relaxed font-light">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <div className={`w-12 h-12 rounded-full ${rev.avatarBg} flex items-center justify-center font-display font-bold text-lg shadow-inner`}>
                  {rev.avatar}
                </div>
                <div>
                  <p className="font-bold text-white text-base">{rev.name}</p>
                  <p className="text-xs text-amber-400/80 font-medium tracking-wide uppercase">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google 5.0 Overall Badge */}
        <div data-aos="zoom-in" className="mt-20 flex justify-center">
          <div className="inline-flex items-center gap-4 bg-white text-neutral-900 px-8 py-4 rounded-full shadow-2xl border border-neutral-100 hover:scale-105 transition-transform">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600 text-3xl">verified</span>
              <span className="font-bold text-neutral-800 text-sm sm:text-base">Google Reviews</span>
            </div>
            <div className="h-6 w-px bg-neutral-200"></div>
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-2xl text-neutral-900">5.0</span>
              <div className="flex text-amber-500">
                <span className="material-symbols-outlined text-lg">star</span>
              </div>
              <span className="text-xs text-neutral-500 font-medium">(250+ Reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
