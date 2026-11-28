import { MapPin, Phone, Mail, Globe, Share2, MessageCircle, ChevronUp } from 'lucide-react';
import { Link } from 'react-scroll';
import { siteData } from '../content/siteData';
import type { OpeningHours, ContactInfo, SocialLink } from '../types';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const openingHours: OpeningHours[] = [
    { day: 'Monday – Thursday', hours: '12:00 PM – 11:00 PM' },
    { day: 'Friday', hours: '12:00 PM – 12:00 AM' },
    { day: 'Saturday', hours: '10:00 AM – 12:00 AM' },
    { day: 'Sunday', hours: '10:00 AM – 11:00 PM' },
  ];

  const contactInfo: ContactInfo = {
    address: 'Al Muroor Road, Abu Dhabi, United Arab Emirates',
    phone: '+971 2 634 4444',
    email: 'info@godavarirestaurant.me',
    mapUrl: 'https://maps.app.goo.gl/GodavariAbuDhabi',
  };

  const socialLinks: SocialLink[] = [
    { platform: 'Instagram', url: 'https://instagram.com/godavarirestaurant', icon: 'camera' },
    { platform: 'Facebook', url: 'https://facebook.com/godavarirestaurant', icon: 'share' },
    { platform: 'Twitter', url: 'https://twitter.com/godavarirest', icon: 'message' },
    { platform: 'WhatsApp', url: 'https://wa.me/97126344444', icon: 'mail' },
  ];

  const SocialIcon = ({ icon, className = '' }: { icon: string; className?: string }) => {
    const icons: Record<string, React.ReactNode> = {
      camera: <Globe className="h-5 w-5" />,
      share: <Share2 className="h-5 w-5" />,
      message: <MessageCircle className="h-5 w-5" />,
      mail: <Mail className="h-5 w-5" />,
    };
    return <span className={className}>{icons[icon] || <Globe className="h-5 w-5" />}</span>;
  };

  return (
    <footer id="contact" className="relative border-t border-white/[0.08] bg-black/95 backdrop-blur-xl">
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-amber-500/5 via-transparent to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          <div className="lg:col-span-1">
            <Link
              to="hero"
              spy={true}
              smooth={true}
              duration={800}
              className="inline-block mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-md"
              aria-label={`${siteData.siteName} - Back to top`}
            >
              <img
                src={siteData.logo}
                alt=""
                className="h-12 w-auto object-contain"
                aria-hidden="true"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 font-light">
              {siteData.tagline}
            </p>
            <p className="text-white/50 text-sm leading-relaxed font-light">
              Authentic Andhra & Telangana cuisine in the heart of Abu Dhabi. Where every dish tells a story of home.
            </p>
          </div>

          <div className="lg:col-span-1">
            <h3 className="font-serif text-xl text-white mb-6">Opening Hours</h3>
            <dl className="space-y-4">
              {openingHours.map((item) => (
                <div key={item.day} className="flex justify-between items-center gap-4">
                  <dt className="text-white/70 text-sm font-medium">{item.day}</dt>
                  <dd className="text-white/50 text-sm font-light whitespace-nowrap">{item.hours}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-1">
            <h3 className="font-serif text-xl text-white mb-6">Visit Us</h3>
            <address className="not-italic space-y-4 text-white/60 text-sm leading-relaxed">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{contactInfo.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-amber-400 shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                  className="hover:text-amber-300 transition-colors"
                >
                  {contactInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-amber-400 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="hover:text-amber-300 transition-colors"
                >
                  {contactInfo.email}
                </a>
              </div>
              <a
                href={contactInfo.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md text-sm font-medium text-amber-300 hover:bg-amber-500/20 hover:border-amber-500/50 transition-all duration-300"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Open in Maps
              </a>
            </address>
          </div>

          <div className="lg:col-span-1">
            <h3 className="font-serif text-xl text-white mb-6">Stay Connected</h3>
            <p className="text-white/60 text-sm mb-6 font-light">
              Join our community for seasonal specials, festival menus, and exclusive invitations.
            </p>
            <form className="mb-6" aria-label="Newsletter signup">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-full bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/50 transition-all duration-300"
                  aria-label="Email address"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase text-black bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.35)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] transition-all duration-300"
                >
                  Subscribe
                </button>
              </div>
            </form>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-amber-300 hover:border-amber-400/50 hover:bg-amber-500/10 transition-all duration-300"
                  aria-label={social.platform}
                >
                  <SocialIcon icon={social.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.08]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm font-light">
              © {currentYear} {siteData.siteName}. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-white/40 text-sm font-light">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <a
                href="#hero"
                className="flex items-center gap-1 hover:text-amber-300 transition-colors"
              >
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
                <span>Back to top</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;