import React, { useState, useMemo } from 'react';
import { CATEGORIES, MENU_ITEMS } from '../data';

export const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllItems, setShowAllItems] = useState(false);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.categories.includes(activeCategory);
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // If not showing all items, show first 4 items
  const displayedItems = showAllItems || searchQuery.trim() !== '' || activeCategory !== 'all'
    ? filteredItems
    : filteredItems.slice(0, 4);

  return (
    <section id="menu" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-aos="fade-up" className="flex flex-col items-center mb-12 text-center">
          <span className="text-amber-800 font-bold text-xs tracking-[0.2em] uppercase mb-3 bg-amber-100/60 px-4 py-1.5 rounded-full">
            Artisanal Flavors
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-8">
            The Culinary Collection
          </h2>

          {/* Search Bar */}
          <div className="w-full max-w-xl relative mb-8">
            <div className="flex items-center bg-white rounded-full px-6 py-3.5 shadow-md border border-neutral-200 focus-within:border-amber-600 focus-within:ring-2 focus-within:ring-amber-500/20 transition-all">
              <span className="material-symbols-outlined text-neutral-400 mr-3">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search your favorite snacks, burgers, pasta..."
                className="bg-transparent border-none outline-none w-full text-neutral-800 placeholder:text-neutral-400 text-base"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-neutral-400 hover:text-neutral-600">
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              )}
            </div>
          </div>

          {/* Filter Pills */}
          <div className="w-full overflow-x-auto no-scrollbar">
            <div className="flex w-max min-w-full gap-3 pb-4 px-4 md:justify-center">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setShowAllItems(true);
                    }}
                    className={`flex-shrink-0 px-6 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all duration-300 ${isActive
                        ? "bg-neutral-900 text-white shadow-md scale-105"
                        : "bg-white/80 border border-neutral-300/80 text-neutral-700 hover:bg-neutral-100"
                      }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Menu Grid */}
        {displayedItems.length === 0 ? (
          <div className="text-center py-16 bg-white/40 rounded-3xl border border-neutral-200 max-w-xl mx-auto">
            <span className="material-symbols-outlined text-5xl text-neutral-300 mb-4">search_off</span>
            <h3 className="font-display text-2xl font-bold text-neutral-800 mb-2">No cravings matched your search</h3>
            <p className="text-neutral-500 mb-6">Try searching for something else or browse all categories.</p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="bg-neutral-900 text-white px-6 py-2.5 rounded-full text-sm font-medium"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 transition-all duration-500">
            {displayedItems.map((item, index) => (
              <div
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={(index % 4) * 100}
                className="group bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-500 border border-neutral-100 flex flex-col justify-between"
              >
                <div>
                  {/* Image Wrapper */}
                  <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-neutral-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    {/* Top Left Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                      {item.isVeg && (
                        <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow flex items-center gap-1 tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span> VEG
                        </span>
                      )}
                      {item.badge && (
                        <span className="bg-amber-400 text-neutral-950 text-[10px] font-extrabold px-2 py-0.5 rounded shadow flex items-center gap-1 tracking-wider">
                          <span className="material-symbols-outlined text-xs">star</span> {item.badge.text}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="px-1">
                    <div className="flex justify-between items-start mb-1.5">
                      <h3 className="font-display font-bold text-xl text-neutral-900 group-hover:text-amber-800 transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-bold text-amber-800 text-lg bg-amber-50 px-2 py-0.5 rounded-lg">
                        ₹{item.price}
                      </span>
                    </div>
                    <p className="text-neutral-500 text-sm line-clamp-2 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View Full Menu CTA */}
        {!showAllItems && filteredItems.length > 4 && searchQuery.trim() === '' && activeCategory === 'all' && (
          <div data-aos="fade-up" className="mt-16 text-center">
            <button
              onClick={() => setShowAllItems(true)}
              className="bg-neutral-900 hover:bg-amber-700 text-white px-12 py-4 rounded-full font-medium text-base shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 inline-flex items-center gap-2"
            >
              <span>View Full Menu ({MENU_ITEMS.length} items)</span>
              <span className="material-symbols-outlined">expand_more</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
