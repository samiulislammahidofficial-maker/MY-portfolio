import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from './SectionHeader';
import SponsorMarquee from './SponsorMarquee';
import {
  EXPERIENCE_CATEGORIES,
  EXPERIENCES,
} from '../data/portfolioData';

export default function ExperienceSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.category === activeCategory);

  return (
    <section
      id="experience"
      className="bg-[#F5F5F5] py-20 sm:py-24 px-6 sm:px-10 border-t border-black/10"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="EXPERIENCE" />

        {/* Interactive Monochrome Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter experience by category"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12"
        >
          {EXPERIENCE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`font-heading text-xs font-bold uppercase tracking-[0.14em] px-5 py-2.5 border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                  isActive
                    ? 'bg-black text-white border-black shadow-sm'
                    : 'bg-white text-black border-black/20 hover:border-black'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Experience Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group bg-white border border-black/10 hover:border-black/35 p-6 sm:p-7 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-4 mb-4">
                    {/* Organization / Club Logo Container */}
                    <div
                      className={`w-14 h-14 shrink-0 rounded-md border border-black/15 p-1.5 flex items-center justify-center overflow-hidden ${
                        item.darkLogo ? 'bg-[#111111]' : 'bg-white'
                      }`}
                    >
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt={item.logoAlt || item.organization}
                          className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                        />
                      ) : (
                        <span className="font-heading font-extrabold text-xs tracking-wider text-black">
                          {item.initials}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#6B6B6B]">
                          {item.category}
                        </span>
                        <span className="font-heading text-[11px] font-semibold px-2.5 py-0.5 bg-[#F5F5F5] border border-black/10 text-black">
                          {item.period}
                        </span>
                      </div>
                      <h3 className="font-heading font-extrabold text-base text-black leading-snug">
                        {item.role}
                      </h3>
                      <p className="font-heading font-semibold text-xs text-[#6B6B6B] mt-0.5">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 mt-4 pt-4 border-t border-black/5">
                    {item.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className="text-sm text-[#333333] leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="mt-2 w-1.5 h-1.5 bg-black shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Infinite Circular Corporate Sponsorships Logo Marquee */}
        <SponsorMarquee />
      </div>
    </section>
  );
}
