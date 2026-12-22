import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Building2,
  Briefcase,
} from 'lucide-react';

function EventPhotoCard({ event, club, onOpenLightbox }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  const images = event.images || [];
  const currentSrc = images[imgIdx];

  useEffect(() => {
    setImgError(false);
  }, [currentSrc]);

  const hasValidImage = Boolean(currentSrc) && !imgError;

  return (
    <article className="group bg-white border border-black/15 hover:border-black/40 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden">
      {/* 16:10 Event Photo Banner or Branded Monochrome Fallback */}
      <div className="relative aspect-[16/10] w-full bg-[#111111] overflow-hidden">
        {hasValidImage ? (
          <button
            type="button"
            onClick={() => onOpenLightbox(event, imgIdx)}
            aria-label={`View ${event.title} photo full screen`}
            className="w-full h-full block focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
          >
            <img
              src={currentSrc}
              alt={event.title}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
            />
            <span className="absolute top-3 right-3 w-8 h-8 bg-black/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          </button>
        ) : (
          /* Sleek Monochrome Branded Visual Card Fallback (zero broken image icon) */
          <div
            className="w-full h-full relative flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          >
            {club.logo && (
              <img
                src={club.logo}
                alt=""
                aria-hidden="true"
                className="w-16 h-16 object-contain opacity-20 grayscale mb-3"
              />
            )}
            <span className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-1">
              {event.date}
            </span>
            <p className="font-heading font-extrabold text-sm uppercase tracking-[0.1em] text-white/90 max-w-xs leading-snug">
              {event.title}
            </p>
          </div>
        )}

        {/* Multi-photo switcher dots if multiple photos exist */}
        {hasValidImage && images.length > 1 && (
          <div className="absolute bottom-2.5 inset-x-0 flex items-center justify-center gap-1.5 z-10">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setImgIdx(i);
                }}
                aria-label={`Show photo ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === imgIdx ? 'w-5 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Structured Event Metadata */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="inline-flex items-center gap-1 font-heading text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 bg-black text-white">
              <Calendar className="w-3 h-3" />
              {event.date}
            </span>
            <span className="inline-flex items-center gap-1 font-heading text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 bg-[#F5F5F5] border border-black/10 text-[#333333]">
              <MapPin className="w-3 h-3" />
              {event.venue}
            </span>
          </div>
          <h3 className="font-heading font-extrabold text-base text-black leading-snug mb-2">
            {event.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#4A4A4A] leading-relaxed line-clamp-3">
            {event.summary}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function ClubDetailModal({ club, onClose }) {
  const [lightbox, setLightbox] = useState(null); // { items: [{src, title, caption}], index: number }

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const showPrev = useCallback(() => {
    setLightbox((prev) =>
      prev
        ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }
        : null
    );
  }, []);

  const showNext = useCallback(() => {
    setLightbox((prev) =>
      prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
    );
  }, []);

  useEffect(() => {
    if (!club) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightbox) closeLightbox();
        else onClose();
      } else if (lightbox && e.key === 'ArrowLeft') {
        showPrev();
      } else if (lightbox && e.key === 'ArrowRight') {
        showNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [club, lightbox, onClose, closeLightbox, showPrev, showNext]);

  const handleOpenLightbox = (event, startIdx = 0) => {
    const items = (event.images || []).map((src) => ({
      src,
      title: event.title,
      meta: `${event.date} • ${event.venue}`,
      caption: event.summary,
    }));
    if (items.length > 0) {
      setLightbox({ items, index: startIdx });
    }
  };

  const activePhoto = lightbox ? lightbox.items[lightbox.index] : null;

  return (
    <AnimatePresence>
      {club && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={club.organization}
          className="fixed inset-0 z-50 bg-[#F5F5F5] overflow-y-auto"
        >
          {/* Sticky Top Bar */}
          <div className="sticky top-0 z-20 bg-black text-white border-b border-white/15">
            <div className="max-w-5xl mx-auto px-6 sm:px-10 py-4 flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2.5 font-heading text-xs font-bold uppercase tracking-[0.16em] text-white hover:text-neutral-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Portfolio
              </button>
              <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                {club.category}
              </span>
            </div>
          </div>

          {/* Editorial Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="max-w-5xl mx-auto px-6 sm:px-10 py-12 sm:py-16 space-y-10"
          >
            {/* Header Card */}
            <div className="bg-black text-white p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-md p-2.5 flex items-center justify-center border border-white/20 ${
                  club.darkLogo ? 'bg-[#0D0D0D]' : 'bg-white'
                }`}
              >
                <img
                  src={club.logo}
                  alt={club.logoAlt || club.organization}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="inline-block font-heading text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1 bg-white/10 border border-white/20 text-neutral-200 mb-3">
                  {club.period}
                </span>
                <h1 className="font-heading font-black text-2xl sm:text-3xl leading-tight mb-1.5">
                  {club.organization}
                </h1>
                <p className="font-heading text-sm sm:text-base font-semibold text-neutral-300">
                  {club.role}
                </p>
              </div>
            </div>

            {/* About & My Role Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {club.about && (
                <div className="bg-white border border-black/10 p-7 shadow-sm">
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-8 h-8 bg-black text-white flex items-center justify-center">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <h2 className="font-heading font-extrabold text-xs sm:text-sm uppercase tracking-[0.16em] text-black">
                      About the Organization
                    </h2>
                  </div>
                  <p className="text-sm text-[#333333] leading-relaxed">{club.about}</p>
                </div>
              )}

              <div className="bg-white border border-black/10 p-7 shadow-sm">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 bg-black text-white flex items-center justify-center">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <h2 className="font-heading font-extrabold text-xs sm:text-sm uppercase tracking-[0.16em] text-black">
                    My Role &amp; Key Contributions
                  </h2>
                </div>
                <ul className="space-y-2.5">
                  {club.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="text-sm text-[#333333] leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="mt-2 w-1.5 h-1.5 bg-black shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Recent & Flagship Activities — Visual Event Cards Grid */}
            {club.events && club.events.length > 0 && (
              <div>
                <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
                  <h2 className="font-heading font-extrabold text-sm sm:text-base uppercase tracking-[0.2em] text-black">
                    Recent &amp; Flagship Activities
                  </h2>
                  <span className="font-heading text-[11px] font-semibold uppercase tracking-wider text-[#6B6B6B]">
                    Click any event photo to view full screen
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {club.events.map((event) => (
                    <EventPhotoCard
                      key={event.id}
                      event={event}
                      club={club}
                      onOpenLightbox={handleOpenLightbox}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Back Button */}
            <div className="pt-4 flex justify-center">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2.5 font-heading text-xs font-bold uppercase tracking-[0.18em] px-8 py-3.5 bg-black text-white hover:bg-neutral-800 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Portfolio
              </button>
            </div>
          </motion.div>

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
                className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
              >
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="absolute top-5 right-5 w-11 h-11 bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {lightbox.items.length > 1 && (
                  <>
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
                  </>
                )}

                <motion.div
                  key={activePhoto.src}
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
                      {activePhoto.meta}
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
        </motion.div>
      )}
    </AnimatePresence>
  );
}
