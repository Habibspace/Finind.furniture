import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Search } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  savedCount: number;
  cartCount: number;
  onOpenSearch: () => void;
  onOpenSaved: () => void;
  onOpenBag: () => void;
  isRevealed?: boolean;
}

export default function Navbar({
  activePage,
  onNavigate,
  savedCount,
  cartCount,
  onOpenSearch,
  onOpenSaved,
  onOpenBag,
  isRevealed = true,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePageClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const navItems: { id: PageId; label: string }[] = [
    { id: 'catalogue', label: 'CATALOGUE' },
    { id: 'rooms', label: 'ROOMS' },
    { id: 'about', label: 'ABOUT' },
    { id: 'materials', label: 'MATERIALS' },
    { id: 'contact', label: 'CONTACT' },
  ];

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: isRevealed ? 1 : 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,backdrop-filter,border-color,padding] duration-300 ease-out ${
          isScrolled
            ? 'bg-[#F4F1EA]/90 backdrop-blur-md border-b border-[#D31D21]/25 shadow-[0_4px_20px_rgba(0,0,0,0.03)] py-1'
            : 'bg-[#F4F1EA] border-b border-[#D31D21]/30 py-2 sm:py-2.5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Zone 1: Brand Wordmark */}
          <button
            onClick={() => handlePageClick('home')}
            className="group flex items-baseline gap-0.5 text-lg sm:text-xl lg:text-2xl font-condensed tracking-[0.16em] text-[#D31D21] uppercase whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity cursor-pointer text-left"
          >
            <span className="group-hover:tracking-[0.18em] transition-all duration-300">FININD</span>
            <span className="text-[11px] sm:text-xs font-sans font-bold -translate-y-1 sm:-translate-y-1.5 ml-0.5">°</span>
          </button>

          {/* Zone 2: Central Nav Links with active indicator and smooth hover underlines */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-9 text-sm sm:text-[15px] lg:text-base font-condensed tracking-[0.16em] uppercase text-[#D31D21]">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handlePageClick(item.id)}
                  className={`relative py-1 cursor-pointer whitespace-nowrap transition-all duration-200 group ${
                    isActive
                      ? 'text-[#D31D21] font-medium'
                      : 'hover:text-[#1A1A1A] opacity-90 hover:opacity-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {/* Underline indicator */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#D31D21] transition-all duration-300 ease-out ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-60'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Utility Links */}
          <div className="flex items-center gap-2 xs:gap-3 sm:gap-6 lg:gap-8 text-xs sm:text-[15px] lg:text-base font-condensed tracking-[0.1em] sm:tracking-[0.16em] uppercase text-[#D31D21] shrink-0">
            <button
              onClick={onOpenSearch}
              className="hover:text-[#1A1A1A] transition-colors cursor-pointer flex items-center gap-1 sm:gap-1.5 py-1 group"
            >
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2] group-hover:scale-110 transition-transform duration-200" />
              <span>SEARCH</span>
            </button>
            <button
              onClick={onOpenSaved}
              className="hover:text-[#1A1A1A] transition-colors cursor-pointer whitespace-nowrap py-1"
            >
              SAVED ({savedCount})
            </button>
            <button
              onClick={onOpenBag}
              className="hover:text-[#1A1A1A] transition-colors cursor-pointer whitespace-nowrap py-1 relative"
            >
              BAG ({cartCount})
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 w-1.5 h-1.5 rounded-full bg-[#D31D21]" />
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1 text-[#D31D21] ml-0.5 cursor-pointer hover:bg-black/5 rounded-xs transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F4F1EA] border-b border-[#D31D21]/30 px-6 py-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-3 text-base font-condensed tracking-[0.16em] uppercase text-[#D31D21]">
              <button
                onClick={() => handlePageClick('home')}
                className={`text-left py-1 hover:opacity-70 transition-opacity ${
                  activePage === 'home' ? 'font-medium underline' : ''
                }`}
              >
                HOME
              </button>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handlePageClick(item.id)}
                  className={`text-left py-1 hover:opacity-70 transition-opacity ${
                    activePage === item.id ? 'font-medium underline' : ''
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </motion.header>
    </>
  );
}
