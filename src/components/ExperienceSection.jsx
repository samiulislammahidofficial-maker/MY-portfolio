import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import SectionHeader from './SectionHeader';
import SponsorMarquee from './SponsorMarquee';
import ClubDetailModal from './ClubDetailModal';
import { EXPERIENCE_CATEGORIES, EXPERIENCES } from '../data/portfolioData';
import { GALLERY_PHOTOS } from '../data/galleryData';

function getClubPreviewPhotos(club) {
  const photos = [];
  // Prefer gallery photos tagged to this club
  for (const p of GALLERY_PHOTOS) {
    if (p.clubTag === club.id && photos.length < 3) {
      photos.push({ src: p.src, title: p.title });
    }
  }
  return photos;
}

export default function ExperienceSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedClub, setSelectedClub] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);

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

        {/* Clickable Experience Cards Grid with Desktop Hover Preview */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const previewPhotos = getClubPreviewPhotos(item);
              const isHovered = hoveredId === item.id;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="relative"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedClub(item)}
                    className="group w-full h-full text-left bg-white border border-black/10 hover:border-black p-6 sm:p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
                  >
                    <div className="w-full">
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

                    {/* Interactive Explore Activities Cue */}
                    <div className="mt-5 pt-3 border-t border-black/5 flex items-center justify-between w-full">
                      <span className="font-heading text-[11px] font-semibold uppercase tracking-wider text-[#6B6B6B]">
                        {item.events?.length || 0}{' '}
                        {(item.events?.length || 0) === 1 ? 'Activity' : 'Activities'}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.14em] text-black group-hover:gap-2.5 transition-all">
                        Explore Activities
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>

                  {/* Desktop Elevated Hover Preview Panel */}
                  <AnimatePresence>
                    {isHovered && (previewPhotos.length > 0 || (item.events && item.events.length > 0)) && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className="hidden lg:block pointer-events-none absolute left-0 right-0 bottom-full mb-3 z-30 bg-[#111111] text-white border border-white/20 shadow-2xl p-4"
                      >
                        {/* Mini Event Photo Strip (2-3 actual photos) */}
                        {previewPhotos.length > 0 && (
                          <div
                            className={`grid gap-2 mb-3 ${
                              previewPhotos.length === 1
                                ? 'grid-cols-1'
                                : previewPhotos.length === 2
                                ? 'grid-cols-2'
                                : 'grid-cols-3'
                            }`}
                          >
                            {previewPhotos.map((photo) => (
                              <div
                                key={photo.src}
                                className="aspect-[16/10] bg-black overflow-hidden border border-white/15"
                              >
                                <img
                                  src={photo.src}
                                  alt={photo.title}
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Top Flagship Events */}
                        {item.events && item.events.length > 0 && (
                          <div className="space-y-1.5 mb-3">
                            {item.events.slice(0, 3).map((ev) => (
                              <div
                                key={ev.id}
                                className="flex items-center justify-between gap-2 text-xs"
                              >
                                <span className="font-heading font-bold text-white truncate">
                                  {ev.title}
                                </span>
                                <span className="shrink-0 inline-flex items-center gap-1 font-heading text-[10px] font-semibold text-neutral-300 bg-white/10 px-2 py-0.5">
                                  <Calendar className="w-2.5 h-2.5" />
                                  {ev.date}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        {item.about && (
                          <p className="text-[11px] text-neutral-300 line-clamp-1 mb-2.5">
                            {item.about}
                          </p>
                        )}

                        <div className="pt-2 border-t border-white/15 flex items-center justify-between text-[10px] font-heading font-bold uppercase tracking-[0.16em] text-white">
                          <span>Click to open full club profile &amp; all photos</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Half-Circular Orbital Corporate Sponsorships Carousel */}
        <SponsorMarquee />
      </div>

      {/* Full-Screen Club & Organization Detail View */}
      <ClubDetailModal club={selectedClub} onClose={() => setSelectedClub(null)} />
    </section>
  );
}
