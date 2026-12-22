import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Award, Building2, BookOpen } from 'lucide-react';

export default function InstitutionDetailModal({ institution, onClose }) {
  useEffect(() => {
    if (!institution) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [institution, onClose]);

  return (
    <AnimatePresence>
      {institution && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={institution.institution}
          className="fixed inset-0 z-50 bg-[#F5F5F5] overflow-y-auto"
        >
          {/* Sticky Top Bar */}
          <div className="sticky top-0 z-10 bg-black text-white border-b border-white/15">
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
                Education Detail
              </span>
            </div>
          </div>

          {/* Editorial Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="max-w-5xl mx-auto px-6 sm:px-10 py-12 sm:py-16 space-y-12"
          >
            {/* Header Card */}
            <div className="bg-black text-white p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
              <div
                className={`w-24 h-24 shrink-0 rounded-md p-2.5 flex items-center justify-center border border-white/20 ${
                  institution.darkLogo ? 'bg-[#0D0D0D]' : 'bg-white'
                }`}
              >
                <img
                  src={institution.logo}
                  alt={institution.logoAlt}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="inline-block font-heading text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1 bg-white/10 border border-white/20 text-neutral-200 mb-3">
                  {institution.period}
                </span>
                <h1 className="font-heading font-black text-2xl sm:text-3xl leading-tight mb-2">
                  {institution.institution}
                </h1>
                <p className="font-heading text-sm sm:text-base font-medium text-neutral-300">
                  {institution.degree}
                </p>
              </div>
            </div>

            {/* Section 1: About the Institution */}
            <div className="bg-white border border-black/10 p-8 sm:p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 bg-black text-white flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
                <h2 className="font-heading font-extrabold text-sm sm:text-base uppercase tracking-[0.18em] text-black">
                  {institution.aboutTitle}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                {institution.aboutText}
              </p>
            </div>

            {/* Section 2: My Place / Academic Standing */}
            <div className="bg-white border border-black/10 p-8 sm:p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 bg-black text-white flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
                <h2 className="font-heading font-extrabold text-sm sm:text-base uppercase tracking-[0.18em] text-black">
                  {institution.myPlaceTitle}
                </h2>
              </div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#6B6B6B] mb-5">
                {institution.myPlaceBadge}
              </p>
              <p className="text-sm sm:text-base text-[#333333] leading-relaxed mb-8">
                {institution.myPlaceText}
              </p>

              {/* Academic Standing & Credentials Grid (CGPA / GPA displayed ONLY inside this view) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {institution.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#F5F5F5] border border-black/15 p-5"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="w-4 h-4 text-black shrink-0" />
                      <span className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#6B6B6B]">
                        {item.label}
                      </span>
                    </div>
                    <p className="font-heading font-bold text-sm text-black leading-snug">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3: Institution & Department Media */}
            {institution.media && institution.media.length > 0 && (
              <div>
                <h2 className="font-heading font-extrabold text-xs sm:text-sm uppercase tracking-[0.2em] text-black mb-5">
                  Institution &amp; Department Media
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {institution.media.map((m) => (
                    <div
                      key={m.src}
                      className="bg-white border border-black/10 overflow-hidden shadow-sm"
                    >
                      <div
                        className={`h-56 p-6 flex items-center justify-center ${
                          m.darkBg ? 'bg-[#111111]' : 'bg-white'
                        }`}
                      >
                        <img
                          src={m.src}
                          alt={m.caption}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="px-5 py-3.5 border-t border-black/10">
                        <p className="font-heading text-xs font-semibold text-[#333333]">
                          {m.caption}
                        </p>
                      </div>
                    </div>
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
        </motion.div>
      )}
    </AnimatePresence>
  );
}
