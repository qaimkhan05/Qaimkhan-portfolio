'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub, FiLayers, FiX, FiCheck } from 'react-icons/fi';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDetails: string;
  image: string;
  tags: string[];
  features: string[];
  liveUrl: string;
  githubUrl: string;
}

const projects: Project[] = [
  {
    id: 'riskiq',
    title: 'RiskIQ',
    category: 'Full Stack',
    description: 'High-performance cybersecurity risk assessment and threat intelligence platform for monitoring vulnerabilities and system risk metrics.',
    fullDetails: 'RiskIQ is an enterprise risk assessment platform designed to track, analyze, and quantify digital security threats in real-time. Built with interactive security health dashboards, automated vulnerability reporting, and threat classification algorithms.',
    image: '/riskiq_cover.jpg',
    tags: ['Next.js 15', 'TypeScript', 'Node.js', 'Cybersecurity', 'Tailwind CSS'],
    features: ['Real-time risk scoring engine', 'Automated vulnerability classification', 'Interactive security health analytics', 'Dark luxury threat intelligence dashboard'],
    liveUrl: '#',
    githubUrl: 'https://github.com/qaimkhan05/RiskIQ'
  },
  {
    id: 'yt-downloader',
    title: 'YT Video Downloader',
    category: 'Full Stack',
    description: 'High-speed media extraction and conversion tool for downloading YouTube videos in multiple resolutions and audio formats.',
    fullDetails: 'YT Video Downloader is a streamlined full-stack web application designed for fast, high-quality video and audio extraction. Features resolution selection, progress tracking, batch queuing, and seamless format conversion.',
    image: '/yt_downloader_cover.jpg',
    tags: ['Python', 'Node.js', 'React', 'FFmpeg', 'Tailwind CSS'],
    features: ['Multi-resolution video extraction (1080p/4K)', 'Instant MP3 & AAC audio conversion', 'Real-time download progress tracker', 'Batch download queue management'],
    liveUrl: '#',
    githubUrl: 'https://github.com/qaimkhan05/YT-video-Downloader'
  },
  {
    id: 'signalist',
    title: 'Signalist',
    category: 'AI SaaS',
    description: 'Automated market trading signal platform sending real-time stock & crypto notifications, technical analysis indicators, and sentiment alerts.',
    fullDetails: 'Signalist is an intelligent market alert platform for traders and investors. It monitors stock and cryptocurrency markets in real-time, executing algorithmic technical indicators (RSI, MACD, Bollinger Bands) and delivering instant notifications.',
    image: '/signalist_cover.jpg',
    tags: ['Next.js', 'Python FastAPI', 'WebSockets', 'Crypto/Stocks', 'Tailwind CSS'],
    features: ['Algorithmic technical indicator engine', 'Instant Telegram & WebSocket signals', 'Crypto & Stock market watchlist', 'Real-time candlestick chart visualization'],
    liveUrl: '#',
    githubUrl: 'https://github.com/qaimkhan05/Signalist'
  }
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Full Stack', 'AI SaaS'];

  const filteredProjects = projects.filter(
    (p) => activeFilter === 'All' || p.category === activeFilter
  );

  return (
    <section id="projects" className="relative overflow-hidden border-t border-white/10 bg-[#090909] px-6 py-24 lg:px-12">
      <div className="hero-glow"></div>

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end mb-12">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-xl">
              <FiLayers className="h-4 w-4 text-gold" />
              <span>Featured Portfolio</span>
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-5xl">
              Selected Projects
            </h2>
            <p className="text-base text-white/70 sm:text-lg">
              Explore recent web applications engineered with modern technology stacks and luxury design standards.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === cat
                    ? 'bg-gold text-black shadow-glow'
                    : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="group flex flex-col overflow-hidden rounded-[2.5rem] border border-white/15 bg-[#101010] shadow-luxe backdrop-blur-xl hover:border-gold/50"
            >
              {/* Project Image Header */}
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 rounded-full border border-white/20 bg-black/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-md">
                  {project.category}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-7">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-gold transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/70 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/70">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-bold uppercase tracking-wider text-gold hover:text-white transition-colors"
                  >
                    View Project Details →
                  </button>

                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub Repo"
                      className="text-white/60 hover:text-white"
                    >
                      <FiGithub className="h-4 w-4" />
                    </a>
                    {project.liveUrl !== '#' ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Live Demo"
                        className="text-white/60 hover:text-gold"
                      >
                        <FiExternalLink className="h-4 w-4" />
                      </a>
                    ) : (
                      <span className="text-white/30 cursor-default" title="Coming Soon">
                        <FiExternalLink className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-[2rem] border border-white/20 bg-[#121212] p-6 shadow-luxe scrollbar-thin"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white hover:bg-white/20 transition-colors backdrop-blur-md"
              >
                <FiX className="h-4 w-4" />
              </button>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="inline-block rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-gold">
                    {selectedProject.category}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white sm:text-3xl pr-8">
                  {selectedProject.title}
                </h3>

                <div className="relative aspect-[16/9] w-full max-h-[220px] overflow-hidden rounded-xl border border-white/10 bg-black">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-white/80">
                  {selectedProject.fullDetails}
                </p>

                {/* Features List */}
                <div className="space-y-2 pt-1">
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-gold">Key Technical Features</h4>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {selectedProject.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-2.5 text-xs text-white/90">
                        <FiCheck className="h-3.5 w-3.5 text-gold shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modal Footer CTA */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 mt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((t) => (
                      <span key={t} className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-white/70">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20"
                    >
                      <FiGithub className="h-3.5 w-3.5" />
                      <span>Repository</span>
                    </a>
                    {selectedProject.liveUrl !== '#' ? (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-gold px-5 py-2 text-xs font-bold uppercase tracking-wider text-black hover:bg-white shadow-glow"
                      >
                        <FiExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white/40 cursor-default">
                        <FiExternalLink className="h-3.5 w-3.5" />
                        <span>Coming Soon</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
