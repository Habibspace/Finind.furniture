import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate?: (page: PageId) => void;
  onReplayPreloader?: () => void;
}

export default function Footer({ onNavigate, onReplayPreloader }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 3000);
    }
  };

  const handleNav = (page: PageId) => {
    if (onNavigate) {
      onNavigate(page);
    }
  };

  return (
    <footer id="about" className="bg-[#D31D21] text-white pt-14 sm:pt-18 pb-0 relative overflow-hidden select-none">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Top Newsletter & Sitemap Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 sm:pb-24 border-b border-white/20">
          {/* Newsletter Column */}
          <div className="lg:col-span-5">
            <div className="text-sm sm:text-base font-condensed tracking-[0.25em] uppercase text-white/90 font-semibold mb-3">
              THE FININD JOURNAL
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium text-white max-w-sm tracking-tight leading-snug">
              Four emails a year, and none of them are sales
            </h3>
            <p className="mt-3 text-sm sm:text-base text-white/80 max-w-md font-light leading-relaxed">
              New edition releases, architectural essays, and notes on timber provenance. We will never clutter your inbox with artificial urgency.
            </p>

            <form onSubmit={handleSubscribe} className="mt-8 flex flex-col sm:flex-row items-stretch gap-2 max-w-md">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-white/10 border border-white/30 px-4 py-3 text-sm sm:text-base font-sans text-white placeholder-white/70 focus:outline-hidden focus:border-white focus:bg-white/15 transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white hover:bg-[#F4F1EA] text-[#D31D21] text-sm font-condensed font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-sm"
              >
                {subscribed ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Subscribed</span>
                  </>
                ) : (
                  <>
                    <span>Sign me up</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-sm sm:text-base font-condensed tracking-wider text-white font-semibold">
                Thank you for joining our journal. Next dispatch in Autumn 2026.
              </p>
            )}
          </div>

          {/* Sitemap Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs sm:text-[13px] font-sans tracking-wide">
            {/* Column 1: Catalogue */}
            <div>
              <div className="text-white font-condensed text-base font-semibold uppercase tracking-[0.16em] mb-4 pb-2 border-b border-white/20">
                Catalogue
              </div>
              <ul className="space-y-2.5 text-white/85">
                <li><button onClick={() => handleNav('catalogue')} className="hover:text-white transition-colors cursor-pointer text-left">In-stock now</button></li>
                <li><button onClick={() => handleNav('catalogue')} className="hover:text-white transition-colors cursor-pointer text-left">Chairs & Loungers</button></li>
                <li><button onClick={() => handleNav('catalogue')} className="hover:text-white transition-colors cursor-pointer text-left">Solid Ash Tables</button></li>
                <li><button onClick={() => handleNav('catalogue')} className="hover:text-white transition-colors cursor-pointer text-left">Storage Cabinets</button></li>
                <li><button onClick={() => handleNav('rooms')} className="hover:text-white transition-colors cursor-pointer text-left">Room Studies</button></li>
                <li><button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer text-left">Trade & contract</button></li>
              </ul>
            </div>

            {/* Column 2: Workshop */}
            <div>
              <div className="text-white font-condensed text-base font-semibold uppercase tracking-[0.16em] mb-4 pb-2 border-b border-white/20">
                Workshop
              </div>
              <ul className="space-y-2.5 text-white/85">
                <li><button onClick={() => handleNav('about')} className="hover:text-white transition-colors cursor-pointer text-left">Our story</button></li>
                <li><button onClick={() => handleNav('materials')} className="hover:text-white transition-colors cursor-pointer text-left">Materials & Mills</button></li>
                <li><button onClick={() => handleNav('materials')} className="hover:text-white transition-colors cursor-pointer text-left">Repair & Parts</button></li>
                <li><button onClick={() => handleNav('about')} className="hover:text-white transition-colors cursor-pointer text-left">Sustainable Forestry</button></li>
                <li><button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer text-left">Visit Ateliers</button></li>
              </ul>
            </div>

            {/* Column 3: Help */}
            <div className="col-span-2 sm:col-span-1">
              <div className="text-white font-condensed text-base font-semibold uppercase tracking-[0.16em] mb-4 pb-2 border-b border-white/20">
                Help & Contact
              </div>
              <ul className="space-y-2.5 text-white/85">
                <li><button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer text-left">White Glove Delivery</button></li>
                <li><button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer text-left">Returns & Exchanges</button></li>
                <li><button onClick={() => handleNav('materials')} className="hover:text-white transition-colors cursor-pointer text-left">Wood & Velvet Care</button></li>
                <li><button onClick={() => handleNav('materials')} className="hover:text-white transition-colors cursor-pointer text-left">Sample Box Request</button></li>
                <li><button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer text-left">Contact Los Angeles Workshop</button></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Legal & Meta Information Row */}
        <div className="pt-8 pb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm sm:text-base font-condensed text-white/80 uppercase tracking-[0.16em]">
          <div>
            Finind Design · 5108 W Adams Blvd, Los Angeles, CA 90016, United States
          </div>
          <div>
            © 2026 Finind Design — Custom Furniture Manufacturing — Los Angeles
          </div>
          <div className="flex items-center gap-4 text-white">
            {onReplayPreloader && (
              <>
                <button
                  onClick={onReplayPreloader}
                  className="hover:text-white/70 transition-colors cursor-pointer text-left"
                >
                  Replay Intro
                </button>
                <span>·</span>
              </>
            )}
            <a href="tel:+13105970877" className="hover:text-white/70 transition-colors">+1 (310) 597-0877</a>
            <span>·</span>
            <a href="mailto:info@fininddesign.com" className="hover:text-white/70 transition-colors">info@fininddesign.com</a>
          </div>
        </div>
      </div>

      {/* Brand Name: Restored original font-display and letter spacing, pushed flush to the bottom */}
      <div className="w-full overflow-hidden pointer-events-none select-none mt-2 sm:mt-4">
        <div className="text-[17vw] leading-none font-black font-display tracking-[0.25em] text-center text-white/85 whitespace-nowrap translate-y-[20%]">
          FININD
        </div>
      </div>
    </footer>
  );
}
