import { useState, useMemo } from 'react';
import { ChevronRight, Sparkles, Flame, Leaf, Coffee, Utensils } from 'lucide-react';
import { siteData } from '../content/siteData';
import type { HighlightItem, HighlightCategory } from '../types';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  biryani: Flame,
  gravies: Leaf,
  starters: Sparkles,
  breakfast: Coffee,
  snacks: Utensils,
  all: Sparkles,
};

interface HighlightCardProps {
  item: HighlightItem;
  index: number;
}

function HighlightCard({ item, index }: HighlightCardProps) {
  const Icon = categoryIcons[item.category] || Sparkles;
  const delay = index * 80;

  return (
    <article
      className="group relative flex-shrink-0 w-[340px] md:w-[380px] rounded-2xl overflow-hidden bg-white/[0.02] backdrop-blur-xl border border-white/[0.06] hover:border-amber-500/30 transition-all duration-700 ease-out"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {item.featured && (
          <div className="absolute top-4 left-4 z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/90 text-black text-xs font-semibold tracking-wider uppercase shadow-lg shadow-amber-500/30">
              <Sparkles className="w-3 h-3" />
              Signature
            </span>
          </div>
        )}
        <div className="absolute bottom-4 right-4 z-10 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
          <button className="group relative px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium hover:bg-white/20 hover:border-white/40 transition-all duration-300 flex items-center gap-2">
            View Details
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      <div className="p-6 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Icon className="w-5 h-5 text-amber-400" />
            <span className="text-xs font-medium tracking-wider uppercase text-amber-300">
              {siteData.highlightCategories.find(c => c.id === item.category)?.label || item.category}
            </span>
          </div>
          <span className="text-right">
            <span className="text-lg font-semibold text-white tabular-nums">{item.price}</span>
            <span className="block text-xs text-white/40 mt-0.5">per serving</span>
          </span>
        </div>

        <h3 className="text-xl font-serif tracking-tight text-white group-hover:text-amber-200 transition-colors duration-300">
          {item.name}
        </h3>
        <p className="text-sm text-white/60 leading-relaxed line-clamp-2">
          {item.description}
        </p>

        <div className="flex items-center gap-3 pt-2 border-t border-white/[0.06]">
          <div className="flex items-center gap-1 text-xs text-white/40">
            <Flame className="w-3.5 h-3.5 text-amber-500/80" />
            <span>Andhra Spice Level</span>
          </div>
          <div className="flex items-center gap-1 ml-auto text-xs text-white/40">
            <Leaf className="w-3.5 h-3.5 text-emerald-400/80" />
            <span>Fresh Daily</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Highlights() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredHighlights = useMemo(() => {
    if (activeCategory === 'all') return siteData.highlights;
    return siteData.highlights.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  const featuredCount = siteData.highlights.filter(h => h.featured).length;

  return (
    <section
      id="highlights"
      className="relative py-24 md:py-32 px-6 overflow-hidden"
      aria-labelledby="highlights-heading"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-amber-500/15 to-transparent blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[250px] bg-gradient-to-tl from-saffron-500/10 to-transparent blur-[100px] rounded-full pointer-events-none" />
      </div>

      <div className="max-w-[1400px] mx-auto">
        <header className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md text-xs font-semibold tracking-widest uppercase text-amber-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>Signature Showcase</span>
          </div>
          <h2 id="highlights-heading" className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-white">
            Dishes That <span className="italic font-normal text-amber-200">Define Us</span>
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            Each plate tells a story of Andhra kitchens — slow-cooked gravies, hand-pounded spices,
            and recipes passed through generations. {featuredCount} signature creations await.
          </p>
        </header>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" role="tablist" aria-label="Dish categories">
          {siteData.highlightCategories.map((cat: HighlightCategory) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              role="tab"
              aria-selected={activeCategory === cat.id}
              aria-controls={`panel-${cat.id}`}
              id={`tab-${cat.id}`}
              className={`px-5 py-2 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                activeCategory === cat.id
                  ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/25'
                  : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div
          id="highlights-panel"
          role="tabpanel"
          aria-labelledby="highlights-heading"
          className="relative"
        >
          <div
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-8 -mx-6 px-6 snap-x snap-mandatory"
            style={{ scrollBehavior: 'smooth' }}
          >
            {filteredHighlights.map((item, index) => (
              <HighlightCard
                key={item.id}
                item={item}
                index={index}
              />
            ))}
          </div>

          {filteredHighlights.length === 0 && (
            <div className="text-center py-16 text-white/50">
              <p>No dishes found in this category.</p>
            </div>
          )}

          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent pointer-events-none" aria-hidden="true" />
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-white/40">
            Showing <span className="text-amber-300 font-medium">{filteredHighlights.length}</span> of{' '}
            <span className="text-amber-300 font-medium">{siteData.highlights.length}</span> dishes
          </p>
        </div>
      </div>
    </section>
  );
}

export default Highlights;