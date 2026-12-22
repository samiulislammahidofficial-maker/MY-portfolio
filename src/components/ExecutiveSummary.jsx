import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowDownRight } from 'lucide-react';
import { EXECUTIVE_SUMMARY, PERSONAL_INFO } from '../data/portfolioData';

export default function ExecutiveSummary() {
  return (
    <section className="bg-[#1D1D1D] text-white py-14 sm:py-16 px-6 sm:px-10 border-t border-white/10">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="font-heading font-bold text-lg sm:text-xl tracking-[0.22em] uppercase text-white mb-5">
          {EXECUTIVE_SUMMARY.title}
        </h2>
        <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-4xl mb-8">
          {EXECUTIVE_SUMMARY.bio}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={PERSONAL_INFO.cvUrl}
            download
            className="inline-flex items-center gap-2.5 font-heading text-xs font-bold uppercase tracking-[0.16em] px-6 py-3 border-l-2 border-r-2 border-white text-white hover:bg-white hover:text-black transition-colors duration-200"
          >
            <Download className="w-4 h-4" />
            Download CV
          </a>
          <a
            href="#experience"
            className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] px-6 py-3 bg-white text-black hover:bg-neutral-200 transition-colors duration-200"
          >
            Explore My Work
            <ArrowDownRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
