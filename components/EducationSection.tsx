'use client';

import { motion } from 'framer-motion';
import { FiBookOpen, FiCheckCircle } from 'react-icons/fi';

const educationList = [
  {
    year: '2018 - 2023',
    degree: 'Pre Medical (Biology)',
   institution: 'SSC (Science Group) – AIMS Education System | FSc (Pre-Medical) – Punjab Group of Colleges',
    grade: '75%',
    description: 'Completed a comprehensive science curriculum with a strong focus on Biology, Chemistry, Physics, and Mathematics, developing analytical thinking and problem-solving skills.',
  courses: [
    'Biology',
    'Chemistry',
    'Physics',
    'Mathematics'
  ]
  },
 {
    year: '2024 - Present',
  degree: 'BS COMPUTER SCIENCE',
  institution: 'Bahria University Islamabad',
  grade: '75%',
  description: 'Focused on modern full-stack web development, mastering HTML, CSS, JavaScript, Node.js, React, Next.js, databases, and backend development through hands-on projects and continuous learning.',
  courses: [
    'HTML, CSS & JavaScript',
    'C++ , Python , OOP , & DSA',
    'React.js & Next.js',
    'Node.js & Express.js',
    'Database Management (MongoDB)'
  ]
}
];

export default function EducationSection() {
  return (
    <section id="education" className="relative overflow-hidden border-t border-white/10 bg-[#090909] px-6 py-24 lg:px-12">
      <div className="hero-glow"></div>

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-xl">
            <FiBookOpen className="h-4 w-4 text-gold" />
            <span>Academic & Professional Training</span>
          </div>
          <h2 className="text-3xl font-bold text-white sm:text-5xl">
            Education & Background
          </h2>
          <p className="text-base text-white/70 sm:text-lg">
            Solid theoretical foundation combined with continuous specialized industry training.
          </p>
        </div>

        {/* Education Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {educationList.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#111111]/90 p-8 shadow-luxe backdrop-blur-xl hover:border-gold/40 transition-colors"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-gold">
                  {edu.year}
                </span>
                <span className="text-xs font-medium text-white/50">{edu.grade}</span>
              </div>

              <h3 className="mt-5 text-2xl font-bold text-white">{edu.degree}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-gold">{edu.institution}</p>
              
              <p className="mt-4 text-sm leading-relaxed text-white/70">{edu.description}</p>

              {/* Key Courses */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3">Key Focus Areas</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {edu.courses.map((course, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-white/80">
                      <FiCheckCircle className="h-3.5 w-3.5 text-gold shrink-0" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
