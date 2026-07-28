'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCpu } from 'react-icons/fi';

type SkillCategory = 'all' | 'frontend' | 'backend' | 'tools';

interface Skill {
  title: string;
  category: 'frontend' | 'backend' | 'tools';
  value: number;
  description: string;
  iconName: string;
}

const skills: Skill[] = [
  { title: 'React & Next.js & Node.js', category: 'frontend', value: 92, description: 'App router, Server Components, SSR & full-stack Node.js API development.', iconName: 'React' },
  { title: 'Data Structures & Algorithms', category: 'tools', value: 82, description: 'Problem solving with arrays, trees, graphs, sorting & algorithm optimization.', iconName: 'DSA' },
  { title: 'CSS & Styling', category: 'frontend', value: 95, description: 'Custom Design Systems, Glassmorphism, TailwindCSS & Responsive layouts.', iconName: 'CSS' },
  { title: 'HTML & JavaScript', category: 'frontend', value: 96, description: 'Semantic HTML5, modern ES6+ JavaScript, DOM manipulation & event-driven programming.', iconName: 'JS' },
  { title: 'Object Oriented Programming', category: 'tools', value: 88, description: 'Classes, encapsulation, inheritance, polymorphism & software design patterns.', iconName: 'OOP' },
  { title: 'Database (MongoDB)', category: 'backend', value: 88, description: 'Data modeling, schema design, Mongoose ORM & query optimization.', iconName: 'DB' },
  { title: 'Python & FastAPI (AI)', category: 'backend', value: 85, description: 'AI integrations, async web services, OpenAI API & data processing pipelines.', iconName: 'Py' },
  { title: 'C++', category: 'tools', value: 84, description: 'Core programming fundamentals, memory management, pointers & algorithm implementation.', iconName: 'C++' }
];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const filteredSkills = skills.filter((skill) =>
    activeCategory === 'all' ? true : skill.category === activeCategory
  );

  return (
    <section id="skills" className="relative overflow-hidden border-t border-white/10 bg-[#050505] px-6 py-24 lg:px-12">
      <div className="hero-glow"></div>

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end mb-12">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-xl">
              <FiCpu className="h-4 w-4 text-gold" />
              <span>Technical Expertise</span>
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-5xl">
              Skills & Tech Stack
            </h2>
            <p className="text-base text-white/70 sm:text-lg">
              Modern frontend craftsmanship, scalable backend engineering, and intuitive visual animation.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-xl">
            {(['all', 'frontend', 'backend', 'tools'] as SkillCategory[]).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gold text-black shadow-glow'
                    : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {category === 'tools' ? 'core & tools' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c0c0c]/90 p-7 shadow-glow backdrop-blur-xl hover:border-gold/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 font-mono text-xs font-bold text-gold group-hover:scale-110 transition-transform">
                      {skill.iconName}
                    </span>
                    <h3 className="text-xl font-bold text-white">{skill.title}</h3>
                  </div>
                  <span className="font-mono text-sm font-bold text-gold">{skill.value}%</span>
                </div>

                {/* Progress Bar */}
                <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-white/10 p-0.5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-gold via-yellow-200 to-gold"
                  />
                </div>

                <p className="mt-4 text-xs leading-relaxed text-white/60 sm:text-sm">
                  {skill.description}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
