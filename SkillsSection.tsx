'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Skill {
  name: string;
  level: number;
  detail: string;
}

interface SkillCategory {
  label: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    label: 'Analysis',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>
      </svg>
    ),
    skills: [
      { name: 'Data Collection & Cleaning', level: 90, detail: 'Data quality checks, transformation, and normalization' },
      { name: 'Data Analysis & Interpretation', level: 88, detail: 'Statistical analysis, trend identification, pattern recognition' },
      { name: 'Business Intelligence Reporting', level: 85, detail: 'KPI design, performance dashboards, weekly & monthly reports' },
      { name: 'Statistics & Critical Thinking', level: 82, detail: 'Analytical reasoning, problem-solving, logical data interpretation' },
    ],
  },
  {
    label: 'Visualization',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
      </svg>
    ),
    skills: [
      { name: 'Power BI (Dashboarding)', level: 90, detail: 'Interactive reports, KPI dashboards, data visualization' },
      { name: 'Tableau (Data Visualization)', level: 78, detail: 'Charts, story points, and visual analytics' },
      { name: 'Excel (Advanced)', level: 88, detail: 'Pivot tables, charts, advanced formulas, data reporting' },
    ],
  },
  {
    label: 'Data Handling',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>
      </svg>
    ),
    skills: [
      { name: 'SQL (Querying & Manipulation)', level: 85, detail: 'Data querying, filtering, joins, and database operations' },
      { name: 'Python (Data Analysis)', level: 72, detail: 'Data manipulation and analysis with Python' },
      { name: 'Digital Archiving & Info Systems', level: 80, detail: 'Digital archiving systems and information management' },
    ],
  },
];

function SkillBar({ skill, delay }: { skill: Skill; delay: number }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            if (barRef.current) {
              barRef.current.classList.add('animated');
              barRef.current.style.setProperty('--bar-width', `${skill.level}%`);
            }
          }, delay);
        }
      },
      { threshold: 0.5 }
    );
    if (barRef.current) observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [skill.level, delay]);

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
          {skill.name}
        </span>
        <span className="text-xs font-semibold text-[#C0152A]">{skill.level}%</span>
      </div>
      <div className="h-1.5 bg-white/[0.07] rounded-full overflow-hidden">
        <div
          ref={barRef}
          className="skill-bar-fill"
          style={{ '--bar-width': '0%' } as React.CSSProperties}
        />
      </div>
      <p className="text-[11px] text-white/35 mt-1.5">{skill.detail}</p>
    </div>
  );
}

const toolLogos = [
  {
    name: 'Power BI',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
      </svg>
    ),
    color: '#F2C94C',
    desc: 'Dashboarding & Reporting',
  },
  {
    name: 'SQL',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>
      </svg>
    ),
    color: '#56CCF2',
    desc: 'Querying & Manipulation',
  },
  {
    name: 'Excel',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    color: '#27AE60',
    desc: 'Advanced Analysis',
  },
  {
    name: 'Tableau',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v16a2 2 0 0 0 2 2h16"/><rect x="7" y="10" width="3" height="7"/><rect x="12" y="6" width="3" height="11"/><rect x="17" y="13" width="3" height="4"/>
      </svg>
    ),
    color: '#E8740C',
    desc: 'Data Visualization',
  },
  {
    name: 'Python',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C8.5 2 9 3.5 9 5v2h6v1H7.5C5.5 8 4 9.5 4 12s1.5 4 3.5 4H9v-2.5c0-2 1-3 3-3s3 1 3 3V19c0 2-1 3-3 3s-3-1-3-3v-1H7c-2.5 0-4-1.5-4-4s1.5-4 4-4h.5"/><path d="M12 22c3.5 0 3-1.5 3-3v-2H9v-1h7.5c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4H15v2.5c0 2-1 3-3 3s-3-1-3-3V5c0-2 1-3 3-3s3 1 3 3v1h2c2.5 0 4 1.5 4 4s-1.5 4-4 4h-.5"/>
      </svg>
    ),
    color: '#BB6BD9',
    desc: 'Data Analysis',
  },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = React.useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate');
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-20 lg:py-28 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          className="text-center max-w-2xl mx-auto mb-16 animate-on-scroll opacity-100"
          style={{ animation: 'fadeSlideIn 1s ease-out 0.1s both', animationPlayState: 'paused' }}
        >
          <div className="section-label mb-5 inline-flex">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            Skills & Tools
          </div>
          <h2
            className="font-display font-semibold text-white leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}
          >
            Tools I use to turn
            <br />
            <span className="italic font-light text-white/65">data into decisions</span>
          </h2>
        </div>

        {/* Tool Logos */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-14 animate-on-scroll opacity-100"
          style={{ animation: 'fadeSlideIn 1s ease-out 0.2s both', animationPlayState: 'paused' }}
        >
          {toolLogos.map((tool) => (
            <div
              key={tool.name}
              className="glass-card rounded-2xl p-5 flex flex-col items-center gap-3 group hover:border-white/20 transition-all duration-300 cursor-default"
            >
              <span style={{ color: tool.color }} className="group-hover:scale-110 transition-transform duration-300">
                {tool.icon}
              </span>
              <div className="text-center">
                <p className="text-sm font-semibold text-white">{tool.name}</p>
                <p className="text-[11px] text-white/40 mt-0.5">{tool.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Skill Category Tabs + Bars */}
        <div
          className="animate-on-scroll opacity-100"
          style={{ animation: 'fadeSlideIn 1s ease-out 0.3s both', animationPlayState: 'paused' }}
        >
          {/* Tab buttons */}
          <div className="flex flex-wrap gap-2 mb-8">
            {skillCategories.map((cat, i) => (
              <button
                key={cat.label}
                onClick={() => setActiveCategory(i)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === i
                    ? 'bg-[#C0152A] text-white shadow-lg shadow-[rgba(192,21,42,0.3)]'
                    : 'glass-card text-white/60 hover:text-white hover:border-white/20'
                }`}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Skill bars */}
          <div className="glass-card rounded-2xl p-6 lg:p-8">
            <div className="space-y-6">
              {skillCategories[activeCategory].skills.map((skill, i) => (
                <SkillBar key={skill.name} skill={skill} delay={i * 120} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}