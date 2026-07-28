'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiAward, FiCode, FiZap, FiCheckCircle } from 'react-icons/fi';

const highlights = [
  'Full Stack Next.js & React Architecture',
  'Clean Code & Component Reusability',
  'State Management & High Performance APIs',
  'Responsive Design & Custom Micro-animations'
];

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden border-t border-white/10 bg-[#080808] px-6 py-24 lg:px-12">
      <div className="hero-glow"></div>

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Text & Stats */}
          <div className="space-y-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-gold animate-pulse"></span>
              <span>About Qaim Khan</span>
            </div>

            <h2 className="text-3xl font-bold leading-tight text-white sm:text-5xl">
              Crafting high-end web applications with precision engineering.
            </h2>

            <p className="text-base leading-8 text-white/70 sm:text-lg">
              I am a dedicated <strong className="text-white">Full Stack Developer</strong> passionate about converting complex ideas into seamless, intuitive, and visually breathtaking digital experiences. My approach combines clean, scalable code with luxury visual polish.
            </p>

            {/* Highlights List */}
            <div className="grid gap-3 sm:grid-cols-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 backdrop-blur-md">
                  <FiCheckCircle className="h-5 w-5 shrink-0 text-gold" />
                  <span className="text-xs font-medium text-white/85">{item}</span>
                </div>
              ))}
            </div>

            {/* Counter Stats Grid */}
            <div className="grid gap-4 sm:grid-cols-3 pt-2">
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl"
              >
                <FiAward className="h-6 w-6 text-gold mb-2" />
                <p className="text-3xl font-extrabold text-white">1+ Years</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-white/50">Industry Experience</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl"
              >
                <FiCode className="h-6 w-6 text-gold mb-2" />
                <p className="text-3xl font-extrabold text-white">10+ Projects</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-white/50">Successfully Delivered</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl"
              >
                <FiZap className="h-6 w-6 text-gold mb-2" />
                <p className="text-3xl font-extrabold text-white">70.9%</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-white/50">Code Quality & Satisfaction</p>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Professional Portrait Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[2.5rem] border border-white/15 bg-[#121212]/90 p-6 shadow-luxe backdrop-blur-2xl">
              <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-gold/15 blur-3xl pointer-events-none"></div>
              
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0a0a0a] p-6">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-lg">
                  <Image
                    src="/qaim_khan_avatar.jpg"
                    alt="Qaim Khan - Full Stack Developer"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    priority
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-full border border-white/15 bg-black/75 px-4 py-2 text-xs font-medium text-white shadow-glow backdrop-blur-md">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      Available for Projects
                    </span>
                    <span className="text-gold font-bold">Full Stack</span>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <h3 className="text-xl font-bold text-white">Qaim Khan</h3>
                  <p className="text-xs uppercase tracking-widest text-gold font-semibold">Lead Developer & UI Architect</p>
                  <p className="text-sm leading-relaxed text-white/70">
                    Turning ideas into functional applications through vibe coding, backed by strong knowledge of C++, OOP, DSA, DBMS, Python, HTML, CSS, JavaScript, and Node.js.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
