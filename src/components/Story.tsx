import { useState, useEffect, useRef } from 'react';
import { MapPin, Users, Award, Clock, Sparkles, Leaf, Heart } from 'lucide-react';
import { siteData } from '../content/siteData';
import type { StoryBlock, StatItem } from '../types';

const stats: StatItem[] = [
  { label: 'Years of Heritage', value: '15+', icon: Award },
  { label: 'Happy Diners', value: '50K+', icon: Users },
  { label: 'Signature Dishes', value: '25+', icon: Sparkles },
  { label: 'Locations in UAE', value: '3', icon: MapPin },
];

const storyBlocks: StoryBlock[] = [
  {
    id: 'roots',
    headline: 'Rooted in Andhra Pradesh & Telangana',
    body: 'We began with a taste that felt like "home" and a table where we could share it. The aroma of Gongura Mutton simmering in clay pots, the steam rising from hand-pounded biryani — these are not just dishes. They are memories made edible.',
    image: './assets/scraped/APXyLQcl1x5e3k-iK4q1vtBVko8dh8FnhvUfR3hn-536b9a.jpeg',
    imageAlt: 'Traditional Andhra kitchen preparation',
    reverse: false,
  },
  {
    id: 'community',
    headline: 'A Hometown Feeling, Shared Further',
    body: 'What started for the Telugu community in Abu Dhabi has become a gathering place for all. Families celebrating milestones, friends sharing late-night biryani, newcomers discovering Andhra flavors for the first time — every table holds a story.',
    image: './assets/scraped/APXyLQelQtpjJD5YvO0qCgXmbAChfwaXe1PB_Dzi-05a436.jpeg',
    imageAlt: 'Families dining together at Godavari',
    reverse: true,
  },
  {
    id: 'craft',
    headline: 'Craft Honored, Tradition Preserved',
    body: 'Our chefs bring decades of expertise from Hyderabad and Vijayawada kitchens. Every spice blend is roasted and ground in-house. Every gravy simmers for hours. No shortcuts. No compromises. Just the patient craft that makes food taste like home.',
    image: './assets/scraped/APXyLQeHNH1uJfzV3sdrl7Pn1ISm7bbb6nnOXHUc-cb1fff.png',
    imageAlt: 'Chef preparing traditional Andhra spices',
    reverse: false,
  },
];

function StatCounter({ label, value, icon: Icon }: StatItem) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const numericValue = parseInt(value.replace(/\D/g, ''), 10);
  const suffix = value.replace(/[\d,+]/g, '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let current = 0;
          const duration = 2000;
          const steps = 60;
          const increment = numericValue / steps;
          const interval = duration / steps;

          const timer = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
              setCount(numericValue);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, interval);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5, rootMargin: '0px 0px -100px 0px' }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numericValue]);

  return (
    <div ref={ref} className="text-center group">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 mb-4 group-hover:border-amber-400/50 group-hover:bg-amber-500/20 transition-all duration-500">
        <Icon className="w-7 h-7 text-amber-400" />
      </div>
      <div className="text-4xl md:text-5xl font-serif font-bold text-white tabular-nums" style={{ fontVariantNumeric: 'tabular-nums' }}>
        {count.toLocaleString()}{suffix}
      </div>
      <p className="mt-2 text-sm text-white/50 font-medium tracking-wide uppercase">{label}</p>
    </div>
  );
}

function StoryBlockComponent({ block, index }: { block: StoryBlock; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 150);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  const contentClass = `transition-all duration-1000 ease-out ${
    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
  }`;

  const imageClass = `transition-all duration-1000 ease-out ${
    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-102'
  }`;

  return (
    <div
      ref={ref}
      className={`relative flex flex-col lg:flex-row gap-12 md:gap-16 items-center ${block.reverse ? 'lg:flex-row-reverse' : ''} mb-20 md:mb-28 last:mb-0`}
      key={block.id}
    >
      <div className={`lg:w-1/2 ${contentClass}`}>
        <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold tracking-widest uppercase text-amber-300 mb-4">
          Chapter {index + 1}
        </span>
        <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif tracking-tight text-white leading-tight mb-6">
          {block.headline}
        </h3>
        <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl">
          {block.body}
        </p>
        <div className="mt-8 flex items-center gap-6 text-white/50">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-amber-400/80" />
            <span className="text-sm">Fresh Ingredients Daily</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-400/80" />
            <span className="text-sm">Cooked with Care</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-400/80" />
            <span className="text-sm">Slow-Cooked Perfection</span>
          </div>
        </div>
      </div>

      <div className="lg:w-1/2 relative">
        <div className="relative aspect-[4/3] md:aspect-[5/4] rounded-2xl overflow-hidden">
          <img
            src={block.image}
            alt={block.imageAlt}
            className={`${imageClass} w-full h-full object-cover`}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-0 border border-amber-500/10 pointer-events-none" />
        </div>

        <div className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 p-5 md:p-6 bg-black/60 backdrop-blur-xl border border-amber-500/20 rounded-2xl shadow-2xl max-w-xs">
          <div className="flex items-center gap-3 text-white/80">
            <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <span className="text-sm font-medium">Abu Dhabi, UAE</span>
          </div>
          <p className="mt-2 text-xs text-white/50 leading-relaxed">
            {index === 0 && 'Where it all began — our flagship location serving authentic Andhra flavors since 2009.'}
            {index === 1 && 'A space designed for gathering — private dining, family celebrations, and communal feasts.'}
            {index === 2 && 'Our culinary laboratory — where traditional recipes meet modern technique.'}
          </p>
        </div>

        {index === 1 && (
          <div className="absolute -top-6 -right-6 md:-top-8 md:-right-8 w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-amber-500/20 to-saffron-500/20 blur-2xl animate-pulse" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}

export function Story() {
  return (
    <section
      id="story"
      className="relative py-24 md:py-32 px-6 overflow-hidden"
      aria-labelledby="story-heading"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-amber-500/10 to-transparent blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-gradient-to-tl from-saffron-500/10 to-transparent blur-[120px] rounded-full pointer-events-none" />
      </div>

      <div className="max-w-[1400px] mx-auto">
        <header className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md text-xs font-semibold tracking-widest uppercase text-amber-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>Our Journey</span>
          </div>
          <h2 id="story-heading" className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-white">
            The Story <span className="italic font-normal text-amber-200">Behind Every Plate</span>
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            Fifteen years. Three locations. Thousands of shared meals. One unwavering promise:
            authentic Andhra & Telangana flavors, cooked with patience and served with heart.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16 md:mb-20" role="list" aria-label="Restaurant statistics">
          {stats.map((stat, index) => (
            <StatCounter key={stat.label} {...stat} />
          ))}
        </div>

        <div className="space-y-0" role="article" aria-label="Godavari story chapters">
          {storyBlocks.map((block, index) => (
            <StoryBlockComponent key={block.id} block={block} index={index} />
          ))}
        </div>

        <div className="mt-16 md:mt-24 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-sm font-medium text-white/80">
              Exclusively Owned & Operated by the Founder of Godavari Restaurant UAE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Story;