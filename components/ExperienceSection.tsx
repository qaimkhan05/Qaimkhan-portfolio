'use client';

import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiCheckCircle } from 'react-icons/fi';

const experiences = [
  {
    period: '2026 - Present',
    role: 'Lead Full Stack Engineer',
    company: 'Freelance / Contract',
    location: 'Islamabad | Pakistan',
    description: 'Directing the architecture and implementation of enterprise web platforms, custom Next.js design systems, and real-time dashboard applications.',
    achievements: [
      'Architected micro-frontend systems reducing initial load time by 45%',
      'Led team of 3 engineers across Next.js 15, TypeScript, and AWS serverless stack',
      'Engineered interactive canvas & WebGL visual components for luxury brands'
    ]
  },
  {
    period: '2024 - 2025',
    role: 'Backend & Frontend Web Development',
    company: 'Freelance / Contract',
    location: 'Islamabad | Pakistan',
    description: 'Developed modern full-stack web applications using HTML, CSS, JavaScript, Node.js, Python, and relational databases, focusing on performance, responsiveness, and scalable architecture.',
    achievements: [
       'Built 5+ responsive web applications using HTML, CSS, JavaScript, and Node.js',
       'Designed and managed MySQL databases while applying DBMS concepts',
       'Implemented secure authentication, REST APIs, and optimized application performance'
    ]
  },
  {
    period: '2023 - 2024',
    role: 'Frontend Web Development',
    company: 'Freelance / Contract',
    location: 'Islamabad | Pakistan',
    description: 'Developed responsive and interactive web interfaces using HTML, CSS, JavaScript, and modern frontend frameworks, while integrating RESTful APIs and optimizing user experience across devices.',
    achievements: [
      'Built responsive, Website interfaces with HTML, CSS, Tailwind CSS, and JavaScript',
      'Integrated RESTful APIs and implemented efficient client-side data handling',
      'Improved website performance, accessibility, and cross-browser compatibility'
    ]
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative overflow-hidden border-t border-white/10 bg-[#060606] px-6 py-24 lg:px-12">
      <div className="hero-glow"></div>

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-xl">
            <FiBriefcase className="h-4 w-4 text-gold" />
            <span>Career History</span>
          </div>
          <h2 className="text-3xl font-bold text-white sm:text-5xl">
            Work Experience
          </h2>
          <p className="text-base text-white/70 sm:text-lg">
            A proven record of engineering high-impact digital products and leading frontend initiatives.
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative space-y-8 before:absolute before:left-4 before:top-4 before:h-[calc(100%-2rem)] before:w-0.5 before:bg-gradient-to-b before:from-gold before:via-white/20 before:to-transparent lg:before:left-1/2 lg:before:-translate-x-1/2">
          {experiences.map((exp, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex flex-col gap-6 lg:flex-row lg:items-center ${
                  isLeft ? 'lg:justify-start' : 'lg:justify-end'
                }`}
              >
                {/* Timeline Center Dot */}
                <div className="absolute left-4 top-6 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-gold bg-black shadow-glow z-10 lg:left-1/2">
                  <span className="h-2.5 w-2.5 rounded-full bg-gold animate-pulse"></span>
                </div>

                {/* Experience Card */}
                <div className={`ml-10 w-full rounded-[2.5rem] border border-white/10 bg-[#0d0d0d]/90 p-7 shadow-glow backdrop-blur-xl lg:ml-0 lg:w-[calc(50%-2.5rem)] ${
                  isLeft ? 'lg:mr-auto' : 'lg:ml-auto'
                }`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold">
                      <FiCalendar className="h-3.5 w-3.5" />
                      <span>{exp.period}</span>
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
                      {exp.company} • {exp.location}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold text-white">{exp.role}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{exp.description}</p>

                  <div className="mt-5 space-y-2">
                    {exp.achievements.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-white/80">
                        <FiCheckCircle className="h-4 w-4 shrink-0 text-gold mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
