import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Medal, Award, Image as ImageIcon, X } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { GALLERY_PHOTOS } from '../data/galleryData';

function TierIcon({ tier }) {
  if (tier === 'gold') return <Trophy className="w-6 h-6" strokeWidth={1.8} />;
  if (tier === 'silver') return <Medal className="w-6 h-6" strokeWidth={1.8} />;
  return <Award className="w-6 h-6" strokeWidth={1.8} />;
}

export default function AchievementsSection() {
  const [proofPhoto, setProofPhoto] = useState(null);

  useEffect(() => {
    if (!proofPhoto) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setProofPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [proofPhoto]);

  return (
    <section id="achievements" className="bg-[#111111] text-white py-20 sm:py-24 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="ACHIEVEMENTS" dark />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const matchedPhoto = GALLERY_PHOTOS.find(
              (p) => p.achievementId === item.id
            );

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group bg-[#1A1A1A] border border-white/15 hover:border-white p-7 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 border border-white/30 group-hover:bg-white group-hover:text-black flex items-center justify-center transition-colors duration-300">
                      <TierIcon tier={item.tier} />
                    </div>
                    <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.18em] px-3 py-1 bg-white text-black">
                      {item.award}
                    </span>
                  </div>
                  <h3 className="font-heading font-extrabold text-xl text-white mb-2">
                    {item.event}
                  </h3>
                  <p className="text-xs font-heading uppercase tracking-[0.14em] text-neutral-400">
                    {item.category}
                  </p>
                </div>

                {matchedPhoto && (
                  <button
                    type="button"
                    onClick={() => setProofPhoto(matchedPhoto)}
                    className="mt-6 pt-4 border-t border-white/10 w-full flex items-center gap-3 text-left group/btn focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <img
                      src={matchedPhoto.src}
                      alt={matchedPhoto.title}
                      loading="lazy"
                      className="w-12 h-9 object-cover object-top grayscale group-hover/btn:grayscale-0 border border-white/20 transition-all"
                    />
                    <span className="inline-flex items-center gap-1.5 font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-300 group-hover/btn:text-white transition-colors">
                      <ImageIcon className="w-3.5 h-3.5" />
                      View Award Photo
                    </span>
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Award Proof Lightbox */}
      <AnimatePresence>
        {proofPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setProofPhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label={proofPhoto.title}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setProofPhoto(null)}
              aria-label="Close photo"
              className="absolute top-5 right-5 w-11 h-11 bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full flex flex-col items-center"
            >
              <img
                src={proofPhoto.src}
                alt={proofPhoto.title}
                className="max-h-[75vh] w-auto object-contain shadow-2xl"
              />
              <h3 className="font-heading font-bold text-lg text-white mt-4 text-center">
                {proofPhoto.title}
              </h3>
              <p className="text-sm text-neutral-300 mt-1 text-center">
                {proofPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
