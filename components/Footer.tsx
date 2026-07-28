'use client';

import { FiArrowUp } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#040404] px-6 py-12 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Logo & Subtitle */}
          <div className="space-y-2 text-center md:text-left">
            <a href="#top" className="text-lg font-bold uppercase tracking-[0.24em] text-white hover:text-gold transition-colors">
              Qaim Khan
            </a>
            <p className="text-xs text-white/50">
              Senior Full Stack Engineer & UI Architect • Crafting cinematic web apps.
            </p>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-wider text-white/60">
            <a href="#about" className="hover:text-gold transition-colors">About</a>
            <a href="#skills" className="hover:text-gold transition-colors">Skills</a>
            <a href="#projects" className="hover:text-gold transition-colors">Projects</a>
            <a href="#experience" className="hover:text-gold transition-colors">Experience</a>
            <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            suppressHydrationWarning
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-gold hover:text-gold hover:bg-white/10 transition-all duration-300 shadow-glow"
            title="Back to Top"
          >
            <FiArrowUp className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 md:flex-row">
          <p>© {new Date().getFullYear()} Qaim Khan. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <a href="https://github.com/qaimkhan05" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">
              <FaGithub className="h-4 w-4" />
            </a>
            <a href="https://linkedin.com/in/qaim-khan-676511336" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">
              <FaLinkedin className="h-4 w-4" />
            </a>
            <a href="https://wa.me/message/4ZR3LFT3XLOFA1" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">
              <FaWhatsapp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
