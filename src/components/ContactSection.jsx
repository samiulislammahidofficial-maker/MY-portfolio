import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = PERSONAL_INFO.socials.email;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setToast(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setToast(false), 4000);
  };

  return (
    <section
      id="contact"
      className="bg-[#E5E5E5] py-20 sm:py-24 px-6 sm:px-10 text-black"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader title="CONTACT" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="font-heading font-extrabold text-lg uppercase tracking-[0.12em] mb-3">
                Let&apos;s Connect
              </h3>
              <p className="text-sm text-[#4A4A4A] leading-relaxed">
                Open to engineering collaborations, corporate sponsorship partnerships, speaking invitations, and leadership opportunities.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="bg-white/80 border border-black/15 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 bg-black text-white flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#6B6B6B]">
                      Email
                    </p>
                    <a
                      href={PERSONAL_INFO.socials.email}
                      className="text-xs sm:text-sm font-semibold text-black hover:underline truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="shrink-0 p-2 border border-black/20 hover:bg-black hover:text-white transition-colors"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="bg-white/80 border border-black/15 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 bg-black text-white flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#6B6B6B]">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-semibold text-black hover:underline block"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
                <a
                  href={PERSONAL_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-heading text-[10px] font-bold uppercase tracking-[0.14em] px-3 py-2 border border-black/20 hover:bg-black hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </div>

              <div className="bg-white/80 border border-black/15 p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-black text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#6B6B6B]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-black">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Minimalist Left + Bottom Bordered Contact Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
            <div>
              <label htmlFor="contact-name" className="sr-only">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="ENTER YOUR NAME*"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-transparent border-l-[3px] border-b-[3px] border-black px-4 py-3 text-sm font-heading font-semibold placeholder:text-[#6B6B6B] placeholder:text-xs placeholder:tracking-[0.14em] focus:outline-none focus:bg-white/60 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="sr-only">
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="ENTER YOUR EMAIL*"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-transparent border-l-[3px] border-b-[3px] border-black px-4 py-3 text-sm font-heading font-semibold placeholder:text-[#6B6B6B] placeholder:text-xs placeholder:tracking-[0.14em] focus:outline-none focus:bg-white/60 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="contact-subject" className="sr-only">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                placeholder="SUBJECT"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-transparent border-l-[3px] border-b-[3px] border-black px-4 py-3 text-sm font-heading font-semibold placeholder:text-[#6B6B6B] placeholder:text-xs placeholder:tracking-[0.14em] focus:outline-none focus:bg-white/60 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">
                Your Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                placeholder="YOUR MESSAGE*"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-transparent border-l-[3px] border-b-[3px] border-black px-4 py-3 text-sm font-heading font-semibold placeholder:text-[#6B6B6B] placeholder:text-xs placeholder:tracking-[0.14em] focus:outline-none focus:bg-white/60 transition-colors resize-none"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2.5 font-heading font-extrabold text-xs uppercase tracking-[0.22em] px-10 py-3.5 border-l-[3px] border-r-[3px] border-black text-black hover:bg-black hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                SUBMIT
                <Send className="w-3.5 h-3.5" />
              </button>

              <AnimatePresence>
                {toast && (
                  <motion.span
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="font-heading text-xs font-semibold text-black bg-white px-4 py-2 border border-black/20 shadow-sm"
                  >
                    Opening your email client with your message...
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
