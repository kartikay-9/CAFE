import React from 'react';
import { CAFE_INFO } from '../data';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 text-neutral-300 border-t border-neutral-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Brand info */}
        <div className="md:col-span-2 space-y-4">
          <span className="font-display text-3xl font-bold text-white tracking-tight block">
            {CAFE_INFO.name}
          </span>
          <p className="text-neutral-400 max-w-sm text-base leading-relaxed">
            Where Every Craving Meets Comfort. A modern lifestyle café experience in the heart of Ambala.
          </p>
          <div className="flex space-x-4 pt-2">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/#/"
              target="_blank"
              rel="noreferrer"
              aria-label="Snackyaard on Instagram"
              className="w-10 h-10 rounded-full bg-neutral-900 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 flex items-center justify-center text-white transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            {/* Phone */}
            <a href={`tel:${CAFE_INFO.phone}`} className="w-10 h-10 rounded-full bg-neutral-900 hover:bg-amber-700 flex items-center justify-center text-white transition-colors">
              <span className="material-symbols-outlined text-lg">call</span>
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-display font-semibold text-lg text-white mb-6 tracking-wide">Quick Links</h4>
          <ul className="space-y-3.5 text-sm">
            <li><a href="#menu" className="hover:text-amber-400 hover:translate-x-1 transition-all inline-block">Our Menu</a></li>
            <li><a href="#about" className="hover:text-amber-400 hover:translate-x-1 transition-all inline-block">About Snackyaard</a></li>
            <li><a href="#gallery" className="hover:text-amber-400 hover:translate-x-1 transition-all inline-block">Gallery & Interior</a></li>
            <li><a href="#contact" className="hover:text-amber-400 hover:translate-x-1 transition-all inline-block">Contact & Map</a></li>
          </ul>
        </div>

        {/* Legal & Hours */}
        <div>
          <h4 className="font-display font-semibold text-lg text-white mb-6 tracking-wide">Hours & Legal</h4>
          <p className="text-sm text-neutral-400 mb-4">{CAFE_INFO.hours}</p>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">FSSAI License Info</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-neutral-900 flex flex-col sm:flex-row justify-between items-center text-xs text-neutral-500 gap-4">
        <p>© {new Date().getFullYear()} {CAFE_INFO.name} Lifestyle Café. All rights reserved.</p>
        <p className="flex items-center gap-1">
          <span>Crafted for culinary comfort</span>
          <span className="material-symbols-outlined text-xs text-amber-500">favorite</span>
        </p>
      </div>
    </footer>
  );
};
