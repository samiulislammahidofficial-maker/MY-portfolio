import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS } from '../data/portfolioData';

function MonogramLogo({ light = false }) {
  return (
    <a
      href="#top"
      aria-label="Md. Samiul Islam — Back to top"
      className="group inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black"
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-200 group-hover:scale-105"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          stroke={light ? '#FFFFFF' : '#000000'}
          strokeWidth="3"
        />
        <text
          x="20"
          y="26"
          textAnchor="middle"
          fill={light ? '#FFFFFF' : '#000000'}
          fontFamily="Montserrat, sans-serif"
          fontWeight="800"
          fontSize="16"
          letterSpacing="1.5"
        >
          SI
        </text>
      </svg>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/95 backdrop-blur-md shadow-lg py-3.5'
          : 'bg-black/90 lg:bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        {/* Left: SI Monogram (black over light gray on desktop unscrolled, white on dark/mobile/scrolled) */}
        <div className="hidden lg:block">
          <MonogramLogo light={scrolled} />
        </div>
        <div className="lg:hidden">
          <MonogramLogo light={true} />
        </div>

        {/* Desktop Links — constrained to the right black half for 100% contrast */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-heading text-[11px] xl:text-xs font-semibold uppercase tracking-[0.12em] text-white/95 hover:text-white transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 after:bg-white after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="font-heading text-[11px] xl:text-xs font-bold uppercase tracking-[0.12em] bg-white text-black px-4 xl:px-5 py-2.5 rounded-full hover:bg-neutral-200 transition-colors shadow-sm whitespace-nowrap"
          >
            CONTACT ME
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden text-white p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Slide-Down Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile Navigation"
            className="lg:hidden overflow-hidden bg-black border-t border-white/10"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-white/90 hover:text-white py-1.5"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex justify-center font-heading text-xs font-bold uppercase tracking-[0.16em] bg-white text-black px-5 py-3 rounded-full hover:bg-neutral-200 transition-colors"
              >
                CONTACT ME
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
