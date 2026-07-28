'use client';

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCopy, FiCheck, FiMessageSquare } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10 bg-[#070707] px-6 py-24 lg:px-12">
      <div className="hero-glow"></div>

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-xl">
            <FiMessageSquare className="h-4 w-4 text-gold" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl font-bold text-white sm:text-5xl">
            Let’s Build Something Extraordinary.
          </h2>
          <p className="text-base text-white/70 sm:text-lg">
            Have a project in mind or looking for a Senior Full Stack Engineer? Send a message and let’s connect.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-[#101010]/90 p-8 sm:p-10 shadow-luxe backdrop-blur-2xl"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Send Me a Message</h3>

              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-white/60">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Qaim Khan"
                      suppressHydrationWarning
                      className="w-full rounded-2xl border border-white/10 bg-[#161616] px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-gold/60 focus:bg-black"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-white/60">Your Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="qaim@example.com"
                      suppressHydrationWarning
                      className="w-full rounded-2xl border border-white/10 bg-[#161616] px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-gold/60 focus:bg-black"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-white/60">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Web Application Project Inquiry"
                    suppressHydrationWarning
                    className="w-full rounded-2xl border border-white/10 bg-[#161616] px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-gold/60 focus:bg-black"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-white/60">Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your product, timeline, and requirements..."
                    suppressHydrationWarning
                    className="w-full rounded-2xl border border-white/10 bg-[#161616] px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-gold/60 focus:bg-black resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  suppressHydrationWarning
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gold py-4 text-sm font-bold uppercase tracking-wider text-black transition hover:bg-white shadow-glow hover:scale-[1.01] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Sending message...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <FiSend className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>

              {/* Success Notification Alert */}
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center text-sm font-medium text-emerald-400 backdrop-blur-md"
                  >
                    ✓ Thank you! Your message has been sent successfully. I will get back to you within 24 hours.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

          {/* Right Column: Direct Contact Info & Socials */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[2.5rem] border border-white/15 bg-[#101010]/90 p-8 shadow-luxe backdrop-blur-2xl space-y-6">
              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">Contact Information</h3>

              {/* Email Box */}
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <FiMail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-white/50">Direct Email</p>
                    <a
                   href="mailto:qaim22994@gmail.com"
                     className="text-sm font-semibold text-white hover:text-gold transition-colors"
                    >
                     qaim22994@gmail.com
                  </a>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard('qaim22994@gmail.com', 'email')}
                  suppressHydrationWarning
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-gold hover:bg-white/10 transition-colors"
                  title="Copy Email"
                >
                  {copiedEmail ? <FiCheck className="h-4 w-4 text-emerald-400" /> : <FiCopy className="h-4 w-4" />}
                </button>
              </div>

              {/* Phone / WhatsApp Box */}
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <FiPhone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-white/50">Phone / WhatsApp</p>
                    <a href="https://wa.me/message/4ZR3LFT3XLOFA1"className="text-sm font-semibold text-white hover:text-gold transition-colors">
                      +92 327 5652951
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard('+92 327 5652951', 'phone')}
                  suppressHydrationWarning
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-gold hover:bg-white/10 transition-colors"
                  title="Copy Phone Number"
                >
                  {copiedPhone ? <FiCheck className="h-4 w-4 text-emerald-400" /> : <FiCopy className="h-4 w-4" />}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10 text-gold">
                  <FiMapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-white/50">Location</p>
                  <p className="text-sm font-semibold text-white">ISLAMABAD | PAKISTAN</p>
                </div>
              </div>

              {/* Direct WhatsApp Action Button */}
              <a
                href="https://wa.me/message/4ZR3LFT3XLOFA1"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2.5 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 py-3.5 text-xs font-bold uppercase tracking-wider text-emerald-400 hover:bg-emerald-500/20 transition-colors"
              >
                <FaWhatsapp className="h-4 w-4 text-emerald-400" />
                <span>Chat Directly On WhatsApp</span>
              </a>

              {/* Social Channels */}
              <div className="pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3">Connect On Social Media</p>
                <div className="flex gap-3">
                  <a
                    href="https://github.com/qaimkhan05"
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-xs font-semibold text-white hover:border-gold hover:text-gold transition-colors"
                  >
                    <FaGithub className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://linkedin.com/in/qaim-khan-676511336"
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-xs font-semibold text-white hover:border-gold hover:text-gold transition-colors"
                  >
                    <FaLinkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
