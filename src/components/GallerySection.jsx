import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, Plus, LayoutGrid } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { GALLERY_CATEGORIES, GALLERY_PHOTOS } from '../data/galleryData';

const INITIAL_VISIBLE = 16;
const LOAD_STEP = 16;

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const categoryCounts = useMemo(() => {
    const counts = { All: GALLERY_PHOTOS.length };
    for (const cat of GALLERY_CATEGORIES) {
      if (cat !== 'All') {
        counts[cat] = GALLERY_PHOTOS.filter((p) => p.category === cat).length;
      }
    }
    return counts;
  }, []);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const visiblePhotos = filteredPhotos.slice(0, visibleCount);
  const remaining = Math.max(0, filteredPhotos.length - visibleCount);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setVisibleCount(INITIAL_VISIBLE);
    setSelectedIndex(null);
  };

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? filteredPhotos[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-white py-20 sm:py-24 px-6 sm:px-10 border-t border-black/10"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="IN ACTION" />

        <p className="text-center text-sm text-[#6B6B6B] max-w-2xl mx-auto -mt-6 mb-10">
          {GALLERY_PHOTOS.length} moments spanning competition awards, stage speeches, national seminars, BUET club activations, and community impact. Hover to reveal color or click any photo for full screen.
        </p>

        {/* Interactive Category Filter Tabs with Live Counts */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`font-heading text-[11px] font-bold uppercase tracking-[0.12em] px-4 py-2 border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                  isActive
                    ? 'bg-black text-white border-black shadow-sm'
                    : 'bg-[#F5F5F5] text-black border-black/15 hover:border-black'
                }`}
              >
                {category}{' '}
                <span className={isActive ? 'text-neutral-300' : 'text-[#6B6B6B]'}>
                  ({categoryCounts[category] || 0})
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visiblePhotos.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3 }}
              className="group relative aspect-[4/3] overflow-hidden bg-black text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              />

              {/* Top-Right Expand Indicator */}
              <span className="absolute top-3 right-3 w-8 h-8 bg-black/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>

              {/* Bottom Gradient Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/65 to-transparent p-4 pt-10 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block font-heading text-[9px] font-bold uppercase tracking-[0.18em] text-neutral-300 mb-0.5">
                  {item.category}
                </span>
                <h3 className="font-heading font-bold text-xs sm:text-sm text-white leading-snug line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-[11px] text-neutral-300 mt-0.5 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Smart Pagination Controls */}
        {remaining > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + LOAD_STEP)}
              className="inline-flex items-center gap-2 font-heading text-xs font-extrabold uppercase tracking-[0.16em] px-7 py-3.5 border-2 border-black bg-black text-white hover:bg-neutral-800 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Load More Photos ({remaining} Remaining)
            </button>
            <button
              type="button"
              onClick={() => setVisibleCount(filteredPhotos.length)}
              className="inline-flex items-center gap-2 font-heading text-xs font-extrabold uppercase tracking-[0.16em] px-7 py-3.5 border-2 border-black bg-white text-black hover:bg-black hover:text-white transition-colors"
            >
              <LayoutGrid className="w-4 h-4" />
              Show All ({filteredPhotos.length})
            </button>
          </div>
        )}
      </div>

      {/* Full-Screen Color Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-11 h-11 bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col items-center"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[75vh] w-auto object-contain shadow-2xl"
              />
              <div className="mt-5 text-center max-w-2xl">
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                  {activePhoto.category} &bull; {selectedIndex + 1} / {filteredPhotos.length}
                </p>
                <h3 className="font-heading font-bold text-lg text-white mt-1">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-neutral-300 mt-1">{activePhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
