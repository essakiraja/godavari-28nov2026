import { Link } from 'react-scroll';
import { ChevronDown, Sparkles } from 'lucide-react';
import { siteData } from '../content/siteData';
import type { HeroData } from '../types';

export function Hero() {
  const hero = siteData.hero as HeroData;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-headline"
    >
      <div className="absolute inset-0 -z-10">
        <img
          src={hero.backgroundImage}
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/90" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-amber-500/20 to-yellow-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none -z-10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md text-xs font-semibold tracking-widest uppercase text-amber-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" aria-hidden="true" />
            <span>{hero.badge}</span>
            <Sparkles className="h-3 w-3 text-amber-400" aria-hidden="true" />
          </div>

          <h1
            id="hero-headline"
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-white mb-6 leading-[1.1]"
          >
            <span className="block">A Hometown Feeling,</span>
            <span className="block bg-gradient-to-r from-white via-amber-100 to-amber-300 bg-clip-text text-transparent">
              Shared Further
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            {hero.subheadline}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="reservation"
              spy={true}
              smooth={true}
              offset={-80}
              duration={800}
              className="relative overflow-hidden px-10 py-4 rounded-full font-medium text-black bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_40px_rgba(212,175,55,0.7)] transition-all duration-300 before:absolute before:inset-0 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black group"
            >
              {hero.ctaLabel}
              <ChevronDown className="ml-2 h-5 w-5 transition-transform group-hover:translate-y-1" aria-hidden="true" />
            </Link>
            <Link
              to="highlights"
              spy={true}
              smooth={true}
              offset={-80}
              duration={800}
              className="px-10 py-4 rounded-full font-medium text-white/90 border border-white/20 hover:border-amber-400/50 hover:text-white hover:bg-white/5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Explore Menu
            </Link>
          </div>
        </div>

        <div className="mt-20 flex items-center justify-center gap-4">
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="flex items-center gap-2 text-white/50 text-sm font-medium tracking-wider uppercase">
            <span>Scroll to discover</span>
            <div className="relative w-6 h-10">
              <ChevronDown
                className="absolute left-1/2 top-0 -translate-x-1/2 h-5 w-5 text-amber-400 animate-bounce"
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </div>
    </section>
  );
}

export default Hero;