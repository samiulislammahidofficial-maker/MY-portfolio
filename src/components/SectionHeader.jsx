import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({ title, dark = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45 }}
      className="flex flex-col items-center text-center mb-14"
    >
      <h2
        className={`font-heading font-extrabold text-sm sm:text-base tracking-[0.28em] uppercase px-8 py-3 border-[3.5px] ${
          dark
            ? 'border-white text-white'
            : 'border-black text-black'
        }`}
      >
        {title}
      </h2>
      <div className="mt-6 flex items-center gap-3">
        <span className={`block h-[1.5px] w-12 ${dark ? 'bg-white/40' : 'bg-black/40'}`} />
        <span className={`block h-1.5 w-1.5 rotate-45 ${dark ? 'bg-white' : 'bg-black'}`} />
        <span className={`block h-[1.5px] w-12 ${dark ? 'bg-white/40' : 'bg-black/40'}`} />
      </div>
    </motion.div>
  );
}
