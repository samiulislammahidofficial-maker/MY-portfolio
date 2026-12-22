import React from 'react';
import { ChevronUp, Mail, Linkedin, Facebook, Instagram } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white py-14 px-6 text-center">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex flex-col items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.22em] text-white/90 hover:text-white mb-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronUp className="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-1" />
          <span>BACK TO TOP</span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <a
            href={PERSONAL_INFO.socials.email}
            aria-label="Email"
            title="Email"
            className="w-10 h-10 border border-white/25 hover:bg-white hover:text-black flex items-center justify-center transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="w-10 h-10 border border-white/25 hover:bg-white hover:text-black flex items-center justify-center transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            title="Facebook"
            className="w-10 h-10 border border-white/25 hover:bg-white hover:text-black flex items-center justify-center transition-colors"
          >
            <Facebook className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className="w-10 h-10 border border-white/25 hover:bg-white hover:text-black flex items-center justify-center transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
            className="w-10 h-10 border border-white/25 hover:bg-white hover:text-black flex items-center justify-center transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
          </a>
        </div>

        <p className="font-body text-xs text-neutral-400 tracking-wide">
          &copy; 2026 <span className="text-white font-semibold">{PERSONAL_INFO.name}</span>. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
