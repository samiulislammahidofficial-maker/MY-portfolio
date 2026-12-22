import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { GALLERY_ITEMS } from '../data/portfolioData';

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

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

  const activePhoto = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-white py-20 sm:py-24 px-6 sm:px-10 border-t border-black/10"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="IN ACTION" />

        <p className="text-center text-sm text-[#6B6B6B] max-w-2xl mx-auto -mt-6 mb-12">
          Speaking, pitching, and leading campus &amp; community initiatives. Hover to reveal color or click any photo to inspect full screen.
        </p>

        {/* Responsive Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`group relative overflow-hidden bg-black text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-black ${item.span} ${item.aspect}`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className={`w-full h-full object-cover ${item.objectPosition} grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500`}
              />

              {/* Subtle Top-Right Expand Indicator */}
              <span className="absolute top-4 right-4 w-9 h-9 bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Maximize2 className="w-4 h-4" />
              </span>

              {/* Bottom Gradient Caption Bar */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-5 sm:p-6">
                <span className="inline-block font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-300 mb-1">
                  {item.category}
                </span>
                <h3 className="font-heading font-bold text-sm sm:text-base text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-300 mt-1 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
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
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-11 h-11 bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Previous Button */}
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

            {/* Next Button */}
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

            {/* Photo & Caption */}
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
                  {activePhoto.category} &bull; {selectedIndex + 1} / {GALLERY_ITEMS.length}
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
