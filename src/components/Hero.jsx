import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Facebook, Instagram } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

function WhatsAppIcon({ className = 'w-5 h-5' }) {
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

export default function Hero() {
  const socialItems = [
    {
      label: 'Email',
      ariaLabel: 'Email Md. Samiul Islam',
      href: PERSONAL_INFO.socials.email,
      icon: Mail,
      external: false,
    },
    {
      label: 'LinkedIn',
      ariaLabel: 'LinkedIn Profile',
      href: PERSONAL_INFO.socials.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'Facebook',
      ariaLabel: 'Facebook Profile',
      href: PERSONAL_INFO.socials.facebook,
      icon: Facebook,
      external: true,
    },
    {
      label: 'Instagram',
      ariaLabel: 'Instagram Profile',
      href: PERSONAL_INFO.socials.instagram,
      icon: Instagram,
      external: true,
    },
    {
      label: 'WhatsApp',
      ariaLabel: 'Chat on WhatsApp',
      href: PERSONAL_INFO.socials.whatsapp,
      icon: WhatsAppIcon,
      external: true,
    },
  ];

  return (
    <section
      id="top"
      className="relative min-h-screen bg-black overflow-hidden flex flex-col lg:block"
    >
      {/* Desktop Diagonal Left Panel (#D7D7D7) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 bg-[#D7D7D7] hero-clip-left z-10 pointer-events-none"
      />

      {/* Mobile Top Dark Portrait Header */}
      <div className="lg:hidden relative pt-24 pb-0 px-4 bg-black flex flex-col items-center justify-end">
        <div className="relative w-80 sm:w-96 flex items-end justify-center">
          <img
            src={PERSONAL_INFO.heroPortrait}
            alt="Md. Samiul Islam portrait"
            className="w-full max-h-[440px] object-contain object-bottom drop-shadow-[0_12px_32px_rgba(0,0,0,0.9)]"
          />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 lg:min-h-screen flex-1 grid grid-cols-1 lg:grid-cols-12 items-center bg-[#D7D7D7] lg:bg-transparent py-12 lg:py-0">
        {/* Left Typography & Socials */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 lg:pr-8 text-center lg:text-left"
        >
          <p className="font-heading font-bold text-lg sm:text-xl text-black tracking-wide mb-3">
            {PERSONAL_INFO.greeting}
          </p>
          <h1 className="font-heading font-black text-4xl sm:text-5xl xl:text-[3.35rem] leading-[1.08] text-black tracking-tight mb-4">
            {PERSONAL_INFO.name}
          </h1>
          <p className="font-heading font-semibold text-xs sm:text-sm xl:text-[15px] text-[#555555] max-w-[440px] mx-auto lg:mx-0 leading-relaxed mb-10">
            {PERSONAL_INFO.subtitle}
          </p>

          {/* Five Square Tactile Social Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
            {socialItems.map(({ label, ariaLabel, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                aria-label={ariaLabel}
                title={label}
                className="w-12 h-12 bg-[#C4C4C4]/80 hover:bg-black text-black hover:text-white flex items-center justify-center rounded-sm shadow-[0_4px_10px_rgba(0,0,0,0.18)] hover:shadow-[0_6px_14px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <Icon className="w-5 h-5" strokeWidth={2.2} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Desktop Right Portrait Panel (Transparent Cutout anchored seamlessly to bottom of #000000) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="hidden lg:flex lg:col-span-7 h-full min-h-screen items-end justify-center lg:justify-end xl:justify-center relative pt-16"
        >
          <img
            src={PERSONAL_INFO.heroPortrait}
            alt="Md. Samiul Islam"
            className="w-full max-w-[660px] xl:max-w-[740px] max-h-[92vh] object-contain object-bottom select-none"
          />
        </motion.div>
      </div>
    </section>
  );
}
