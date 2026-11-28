import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Story from './components/Story';
import Reservation from './components/Reservation';
import Footer from './components/Footer';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [revealedSections, setRevealedSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealedSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    const sections = document.querySelectorAll('[data-reveal]');
    sections.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-deep text-foreground-primary antialiased">
      <Navbar onScrollTo={scrollToSection} scrollY={scrollY} />

      <main id="main-content" className="relative">
        <Hero id="hero" scrollY={scrollY} />

        <section
          id="highlights"
          data-reveal
          className={`relative ${revealedSections.has('highlights') ? 'revealed' : ''}`}
          aria-labelledby="highlights-heading"
        >
          <Highlights />
        </section>

        <section
          id="story"
          data-reveal
          className={`relative ${revealedSections.has('story') ? 'revealed' : ''}`}
          aria-labelledby="story-heading"
        >
          <Story />
        </section>

        <section
          id="reservation"
          data-reveal
          className={`relative ${revealedSections.has('reservation') ? 'revealed' : ''}`}
          aria-labelledby="reservation-heading"
        >
          <Reservation />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
export { App };