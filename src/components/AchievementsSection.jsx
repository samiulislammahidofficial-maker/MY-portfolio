import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ACHIEVEMENTS } from '../data/portfolioData';

function TierIcon({ tier }) {
  if (tier === 'gold') return <Trophy className="w-6 h-6" strokeWidth={1.8} />;
  if (tier === 'silver') return <Medal className="w-6 h-6" strokeWidth={1.8} />;
  return <Award className="w-6 h-6" strokeWidth={1.8} />;
}

export default function AchievementsSection() {
  return (
    <section id="achievements" className="bg-[#111111] text-white py-20 sm:py-24 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="ACHIEVEMENTS" dark />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, idx) => (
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
