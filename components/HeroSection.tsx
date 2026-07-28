'use client';

import { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { FiDownload, FiMail, FiVolume2, FiVolumeX, FiPlay, FiPause, FiCheckCircle } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const subtitles = [
  { display: 'Hi, I’m Qaim Khan.', speech: 'Hi, I am Qaiym Khan.' },
  { display: 'A Full Stack Developer crafting luxury web experiences.', speech: 'A Full Stack Developer crafting luxury web experiences.' },
  { display: 'I build scalable web apps, intuitive interfaces & high-performance products.', speech: 'I build scalable web apps, intuitive interfaces, and high performance products.' },
  { display: 'Welcome to my digital space.', speech: 'Welcome to my digital space.' }
];

export default function HeroSection() {
  const [currentSubtitleIdx, setCurrentSubtitleIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showCvModal, setShowCvModal] = useState(false);

  const speakText = useCallback((text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92;
    utterance.pitch = 1.0;
    utterance.lang = 'en-US';

    const voices = window.speechSynthesis.getVoices();
    const maleVoice = voices.find(
      (v) => v.lang.startsWith('en') && (v.name.includes('Male') || v.name.includes('David') || v.name.includes('Google US English') || v.name.includes('Natural'))
    ) || voices.find((v) => v.lang.startsWith('en'));

    if (maleVoice) {
      utterance.voice = maleVoice;
    }

    utterance.onstart = () => {};
    utterance.onend = () => {};
    utterance.onerror = () => {};

    window.speechSynthesis.speak(utterance);
  }, []);

  // Auto mute/stop voice when user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
        setIsMuted(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Subtitle loop & speech trigger
  useEffect(() => {
    if (!isPlaying) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }

    const currentSpeechText = subtitles[currentSubtitleIdx].speech;
    
    if (!isMuted) {
      speakText(currentSpeechText);
    }

    const timer = setTimeout(() => {
      setCurrentSubtitleIdx((prev) => (prev + 1) % subtitles.length);
    }, 4200);

    return () => {
      clearTimeout(timer);
    };
  }, [currentSubtitleIdx, isPlaying, isMuted, speakText]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-intro-element', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12
      });

      gsap.to('.hero-video-card', {
        scale: 1,
        opacity: 1,
        duration: 1.1,
        ease: 'expo.out'
      });

      ScrollTrigger.create({
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.8,
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.to('.hero-video-card', {
            scale: 1 - progress * 0.08,
            y: progress * 60,
            ease: 'power1.out'
          });
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const toggleMute = () => {
    const nextMuteState = !isMuted;
    setIsMuted(nextMuteState);

    if (nextMuteState) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } else if (isPlaying) {
      speakText(subtitles[currentSubtitleIdx].speech);
    }
  };

  const togglePlay = () => {
    const nextPlayState = !isPlaying;
    setIsPlaying(nextPlayState);

    if (!nextPlayState) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } else if (!isMuted) {
      speakText(subtitles[currentSubtitleIdx].speech);
    }
  };

  return (
    <section id="top" className="hero-section relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.18),_transparent_35%),linear-gradient(180deg,_#050505_0%,_#0b0b0b_100%)] px-6 pt-28 pb-20 lg:px-12 lg:pt-36 lg:pb-32">
      <div className="hero-glow"></div>

      <div className="mx-auto flex max-w-7xl flex-col gap-14 lg:flex-row lg:items-center lg:gap-12">
        {/* Left Column - Headline & Intro */}
        <div className="z-10 max-w-2xl space-y-6 text-white">
          <div className="hero-intro-element inline-flex items-center gap-3 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-xl shadow-glow">
            <div className="relative h-6 w-6 overflow-hidden rounded-full border border-gold/50">
              <Image
                src="/qaim_khan_avatar.jpg"
                alt="Qaim Khan"
                fill
                className="object-cover"
              />
            </div>
            <span>Full Stack Software Developer</span>
          </div>

          <div className="hero-intro-element space-y-4">
            <h1 className="hero-headline font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-6xl lg:text-7xl tracking-tight">
              Building <span className="bg-gradient-to-r from-gold via-white to-gold bg-clip-text text-transparent">cinematic</span> digital products.
            </h1>
            <p className="max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              Hi, I’m <span className="font-semibold text-white">Qaim Khan</span>. I craft high-performance web applications with luxury visual design, clean code architecture, and interactive motion graphics.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="hero-intro-element flex flex-wrap gap-4 pt-2">
            <a
              href="#contact"
              suppressHydrationWarning
              className="inline-flex items-center justify-center rounded-full border border-gold bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-white hover:border-white shadow-glow hover:scale-[1.02]"
            >
              Start A Project
            </a>
            <button
              onClick={() => setShowCvModal(true)}
              suppressHydrationWarning
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/15 hover:border-white/30 backdrop-blur-xl"
            >
              <FiDownload className="mr-2 h-4 w-4 text-gold" /> View Resume / CV
            </button>
          </div>

          {/* Direct Email & Social Links */}
          <div className="hero-intro-element flex flex-wrap items-center gap-6 pt-4 border-t border-white/10 text-xs text-white/70">
            <a
              href="mailto:qaim22994@gmail.com"
              suppressHydrationWarning
              className="inline-flex items-center gap-2 transition hover:text-gold"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5">
                <FiMail className="h-4 w-4 text-gold" />
              </span>
              <span>qaim22994@gmail.com</span>
            </a>

            <div className="flex items-center gap-3">
              <a
                href="https://github.com/qaimkhan05"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                suppressHydrationWarning
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-gold hover:text-gold hover:bg-white/10"
              >
                <FaGithub className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com/in/qaim-khan-676511336"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                suppressHydrationWarning
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-gold hover:text-gold hover:bg-white/10"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/message/4ZR3LFT3XLOFA1"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                suppressHydrationWarning
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-gold hover:text-gold hover:bg-white/10"
              >
                <FaWhatsapp className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column - Clean Photorealistic Avatar Card */}
        <div className="hero-video-card relative mx-auto flex max-w-2xl flex-1 transform scale-95 opacity-0 lg:max-w-[650px]">
          <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-r from-gold/30 via-white/10 to-gold/20 blur-xl opacity-60"></div>
          
          <div className="relative w-full overflow-hidden rounded-[2.5rem] border border-white/15 bg-[#0e0e0e] p-2 shadow-luxe backdrop-blur-2xl">
            
            {/* Avatar Container */}
            <div className="relative aspect-video overflow-hidden rounded-[2rem] bg-black group">
              <Image
                src="/qaim_real_avatar.jpg"
                alt="Qaim Khan Portrait"
                fill
                className={`object-cover transition-transform duration-1000 ${isPlaying ? 'scale-105' : 'scale-100 filter grayscale-[15%]'}`}
                priority
              />

              {/* Minimal Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none"></div>

              {/* Top Controls Overlay */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
                <button
                  onClick={togglePlay}
                  suppressHydrationWarning
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:bg-white/20"
                  title={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? <FiPause className="h-4 w-4" /> : <FiPlay className="h-4 w-4 ml-0.5" />}
                </button>
                <button
                  onClick={toggleMute}
                  suppressHydrationWarning
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:bg-white/20"
                  title={isMuted ? 'Unmute Audio Voice' : 'Mute Voice'}
                >
                  {isMuted ? <FiVolumeX className="h-4 w-4 text-white/60" /> : <FiVolume2 className="h-4 w-4 text-gold animate-pulse" />}
                </button>
              </div>

              {/* Subtle Waveform Indicator (Only when voice active) */}
              {!isMuted && isPlaying && (
                <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 border border-gold/40 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-gold animate-ping"></span>
                  <span className="text-[11px] font-semibold text-gold">Voice Active</span>
                </div>
              )}

              {/* Minimal Captions Overlay */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                <div className="rounded-2xl border border-white/15 bg-black/80 px-4 py-3 text-sm leading-snug text-white shadow-glow backdrop-blur-xl">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={subtitles[currentSubtitleIdx].display}
                      initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
                      transition={{ duration: 0.3 }}
                      className="font-medium text-white/95"
                    >
                      {subtitles[currentSubtitleIdx].display}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* CV Preview Modal */}
      <AnimatePresence>
        {showCvModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-lg rounded-3xl border border-white/20 bg-[#121212] p-8 shadow-luxe"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <FiCheckCircle className="h-5 w-5 text-gold" />
                  <h3 className="text-xl font-bold text-white">Qaim Khan Resume</h3>
                </div>
                <button
                  onClick={() => setShowCvModal(false)}
                  suppressHydrationWarning
                  className="rounded-full bg-white/10 p-2 text-white/70 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="my-6 space-y-4 text-sm text-white/80">
                <p><strong className="text-gold">Role:</strong> Senior Full Stack Developer</p>
                <p><strong className="text-gold">Experience:</strong> 1+ Years in React, Next.js, Node.js, Python, TailwindCSS & Cloud</p>
                <p><strong className="text-gold">Specialization:</strong> Luxury Frontend UX, API Architecture, Microservices, Performance Tuning</p>
                <p><strong className="text-gold">Location:</strong> Available for Worldwide Remote & Contract Work</p>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setShowCvModal(false)}
                  suppressHydrationWarning
                  className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setShowCvModal(false)}
                  suppressHydrationWarning
                  className="rounded-full bg-gold px-6 py-2.5 text-xs font-bold text-black hover:bg-white"
                >
                  Request Detailed PDF CV
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
