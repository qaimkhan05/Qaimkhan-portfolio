'use client';

import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';

const certificates = [
{
  title: 'Web Development',
  issuer: 'Software Productivity Strategistics (SPS)',
  date: '2024',
  badge: 'Web Development',
  skills: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'Responsive Web Design'
  ]
},
  {
    title: 'Advanced DATABASE MANAGEMENT SYSTEM',
    issuer: 'Pakistan Statistical Bureau',
    date: '2025',
    badge: 'Professional Specialization',
    skills: ['DBMS', 'SQL Querying', 'Data Modeling', 'Database Architecture']
  },
 {
  title: 'Python & AI Integration',
  issuer: 'Self Learning',
  date: '2026',
  badge: 'Artificial Intelligence',
  skills: [
    'Python Programming',
    'Machine Learning Basics',
    'AI Model Integration',
    'OpenAI API & Automation'
  ]
},
{
  title: 'C++ Programming',
  issuer: 'Self Learning',
  date: '2024',
  badge: 'C++ & DSA',
  skills: [
    'C++ Programming',
    'Object-Oriented Programming (OOP)',
    'Data Structures & Algorithms (DSA)',
    'Problem Solving'
  ]
}
];

export default function CertificatesSection() {
  return (
    <section id="certificates" className="relative overflow-hidden border-t border-white/10 bg-[#060606] px-6 py-24 lg:px-12">
      <div className="hero-glow"></div>

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-xl">
            <FiAward className="h-4 w-4 text-gold" />
            <span>Industry Credentials</span>
          </div>
          <h2 className="text-3xl font-bold text-white sm:text-5xl">
            Certifications & Recognition
          </h2>
          <p className="text-base text-white/70 sm:text-lg">
            Verified expertise from leading global technology platforms and design academies.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0d0d0d]/90 p-8 shadow-glow backdrop-blur-xl hover:border-gold/40 transition-all duration-300"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold">
                  {cert.badge}
                </span>
                <span className="font-mono text-xs text-white/50">{cert.date}</span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-white group-hover:text-gold transition-colors">
                {cert.title}
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-white/60">
                {cert.issuer}
              </p>

              <div className="mt-6 flex flex-wrap gap-2 pt-2 border-t border-white/10">
                {cert.skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/70">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
