import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Briefcase, Megaphone, Award, ArrowRight } from 'lucide-react';
import SectionHeader from './SectionHeader';
import InstitutionDetailModal from './InstitutionDetailModal';
import { CORE_PILLARS, EDUCATION, CERTIFICATION } from '../data/portfolioData';

const PILLAR_ICONS = {
  Compass,
  Briefcase,
  Megaphone,
};

export default function AboutSection() {
  const [selectedInstitution, setSelectedInstitution] = useState(null);

  return (
    <section id="about" className="bg-[#F5F5F5] py-20 sm:py-24 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="ABOUT ME" />

        {/* Three Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {CORE_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[pillar.icon] || Compass;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="bg-white border border-black/10 p-8 shadow-sm hover:shadow-md hover:border-black/30 transition-all duration-300"
              >
                <div className="w-12 h-12 border-2 border-black flex items-center justify-center mb-6">
                  <Icon className="w-5 h-5 text-black" strokeWidth={1.8} />
                </div>
                <h3 className="font-heading font-bold text-sm uppercase tracking-[0.14em] text-black mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Education (Clickable Cards — NO CGPA/GPA on Main Page) & Certification */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 flex flex-col gap-6">
            {EDUCATION.map((edu, index) => (
              <motion.button
                key={edu.id}
                type="button"
                onClick={() => setSelectedInstitution(edu)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="group w-full text-left bg-white border border-black/10 hover:border-black p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <div
                  className={`w-16 h-16 shrink-0 border border-black/15 rounded-md p-2 flex items-center justify-center overflow-hidden ${
                    edu.darkLogo ? 'bg-[#111111]' : 'bg-white'
                  }`}
                >
                  <img
                    src={edu.logo}
                    alt={edu.logoAlt}
                    className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="font-heading font-bold text-base text-black">
                      {edu.institution}
                    </h3>
                    <span className="font-heading text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 bg-[#F5F5F5] text-[#1A1A1A] border border-black/10">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-[#6B6B6B] mb-3">{edu.degree}</p>
                  <span className="inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.14em] text-black group-hover:gap-2.5 transition-all">
                    Explore Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* CSWA Certification Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="lg:col-span-4 bg-[#1A1A1A] text-white p-7 flex flex-col justify-between border border-black shadow-md"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-white text-black flex items-center justify-center rounded-sm">
                  <Award className="w-6 h-6" strokeWidth={2} />
                </div>
                <span className="font-heading text-[10px] font-bold tracking-[0.2em] uppercase px-2.5 py-1 border border-white/30 text-white/90">
                  {CERTIFICATION.badge}
                </span>
              </div>
              <h3 className="font-heading font-extrabold text-lg leading-snug mb-2">
                {CERTIFICATION.title}
              </h3>
              <p className="font-heading text-xs uppercase tracking-[0.16em] text-neutral-400 mb-4">
                {CERTIFICATION.issuer}
              </p>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {CERTIFICATION.description}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/15 font-heading text-[11px] uppercase tracking-[0.18em] text-neutral-400">
              3D CAD &amp; Engineering Design
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Screen Institution Detail View */}
      <InstitutionDetailModal
        institution={selectedInstitution}
        onClose={() => setSelectedInstitution(null)}
      />
    </section>
  );
}
