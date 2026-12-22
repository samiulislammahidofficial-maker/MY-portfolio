import React from 'react';
import { motion } from 'framer-motion';
import {
  Box,
  Ruler,
  Code2,
  FileCode,
  Figma,
  Palette,
  FileSpreadsheet,
  Kanban,
  Target,
  Users,
  Handshake,
  CalendarCheck,
  Mic,
  MessageSquare,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { SKILLS } from '../data/portfolioData';

const ICON_MAP = {
  Box,
  Ruler,
  Code2,
  FileCode,
  Figma,
  Palette,
  FileSpreadsheet,
  Kanban,
  Target,
  Users,
  Handshake,
  CalendarCheck,
  Mic,
  MessageSquare,
};

function SkillRow({ heading, items }) {
  return (
    <div className="mb-14 last:mb-0">
      <h3 className="font-heading font-bold text-xs sm:text-sm uppercase tracking-[0.22em] text-black mb-7 text-center sm:text-left">
        {heading}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {items.map((skill, idx) => {
          const Icon = ICON_MAP[skill.icon] || Box;
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="group bg-[#F5F5F5] hover:bg-black text-black hover:text-white border border-black/15 p-5 flex flex-col items-center justify-center text-center gap-3 transition-all duration-250 shadow-sm hover:-translate-y-0.5"
            >
              <Icon
                className="w-7 h-7 text-black group-hover:text-white transition-colors"
                strokeWidth={1.7}
              />
              <span className="font-heading font-semibold text-[11px] uppercase tracking-[0.08em] leading-snug">
                {skill.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="bg-white py-20 sm:py-24 px-6 sm:px-10 border-t border-black/5">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="SKILLS" />
        <SkillRow heading="Technical & Engineering Skills" items={SKILLS.technical} />
        <SkillRow heading="Core Competencies" items={SKILLS.competencies} />
      </div>
    </section>
  );
}
