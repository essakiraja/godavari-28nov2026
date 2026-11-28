import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, ChevronDown } from 'lucide-react';
import { siteData } from '../content/siteData';
import type { NavLink } from '../types';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/70 backdrop-blur-xl border-b border-white/[0.08]'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex h-16 items-center justify-between">
          <Link
            to="hero"
            spy={true}
            smooth={true}
            offset={-80}
            duration={800}
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-md"
            aria-label={`${siteData.siteName} - Home`}
          >
            <img
              src={siteData.logo}
              alt=""
              className="h-10 w-auto object-contain"
              aria-hidden="true"
            />
            <span className="hidden sm:block font-serif text-xl text-white">
              Godavari
            </span>
          </Link>

          <div className="hidden md:flex md:items-center md:gap-8">
            {siteData.navLinks.map((link: NavLink) => (
              <Link
                key={link.href}
                to={link.href.replace('#', '')}
                spy={true}
                smooth={true}
                offset={-80}
                duration={800}
                className="text-sm font-medium text-white/80 hover:text-amber-300 transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-0 after:bg-amber-400 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex md:items-center md:gap-4">
            <Link
              to="reservation"
              spy={true}
              smooth={true}
              offset={-80}
              duration={800}
              className="relative overflow-hidden px-6 py-2.5 rounded-full font-medium text-black bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_0_35px_rgba(212,175,55,0.6)] transition-all duration-300 before:absolute before:inset-0 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Reserve a Table
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileOpen ? 'max-h-96 opacity-100 pt-4 pb-6' : 'max-h-0 opacity-0'
          }`}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-2">
            {siteData.navLinks.map((link: NavLink) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-4 py-3 text-left text-base font-medium text-white/80 hover:text-amber-300 hover:bg-white/5 rounded-xl transition-all duration-200"
              >
                {link.label}
              </button>
            ))}
            <Link
              to="reservation"
              spy={true}
              smooth={true}
              offset={-80}
              duration={800}
              className="mx-4 mt-2 flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium text-black bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_0_35px_rgba(212,175,55,0.6)] transition-all duration-300 before:absolute before:inset-0 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;