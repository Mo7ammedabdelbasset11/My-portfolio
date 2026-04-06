'use client';

import React, { useEffect, useRef, useState } from 'react';

const statItems = [
  { value: 2, suffix: '+', label: 'Years of Analytical Experience' },
  { value: 12, suffix: '+', label: 'Dashboards Delivered' },
  { value: 3, suffix: '', label: 'Certifications Earned' },
  { value: 5, suffix: '', label: 'Core Analytics Tools' },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 1600;
          const step = 16;
          const increment = target / (duration / step);
          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="font-display font-semibold text-4xl lg:text-5xl text-white">
      {count}{suffix}
    </span>
  );
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 lg:py-28 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Bio */}
          <div
            className="animate-on-scroll opacity-100"
            style={{ animation: 'fadeSlideIn 1s ease-out 0.1s both', animationPlayState: 'paused' }}
          >
            <div className="section-label mb-6">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>
              </svg>
              About Me
            </div>

            <h2
              className="font-display font-semibold leading-tight text-white mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Analytical thinker,
              <br />
              <span className="italic font-light text-white/70">data storyteller</span>
            </h2>

            <div className="accent-line mb-8" />

            <div className="space-y-4 text-white/60 leading-relaxed text-[15px]">
              <p>
                I'm Mohammed Abdelbasset Ahmed, a highly motivated Data Analyst with 1.5 years of
                experience in data collection, cleaning, visualization, and reporting.
              </p>
              <p>
                I specialize in transforming raw data into meaningful insights that support strategic
                decision-making. My work spans audience and engagement analysis for content creators,
                sales and marketing analytics for a clothing brand, and building interactive dashboards.
              </p>
              <p>
                Proficient in <span className="text-white/85 font-medium">Power BI, SQL, Excel, Tableau, and Python</span>,
                with a strong background in{' '}
                <span className="text-white/85 font-medium">statistics and digital archiving systems</span>.
              </p>
            </div>

            {/* Key strengths */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                'Analytical Thinking',
                'Creativity',
                'Team Collaboration',
                'Communication',
                'Time Management',
                'Multitasking',
              ].map((strength) => (
                <div key={strength} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C0152A] shrink-0" />
                  <span className="text-sm text-white/65 font-medium">{strength}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button
                className="btn-primary px-6 py-2.5 text-sm inline-flex items-center gap-2"
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View My Projects
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Right: Stats */}
          <div
            className="animate-on-scroll opacity-100"
            style={{ animation: 'fadeSlideIn 1s ease-out 0.3s both', animationPlayState: 'paused' }}
          >
            {/* Stat grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {statItems.map((stat) => (
                <div key={stat.label} className="glass-card rounded-2xl p-6 flex flex-col gap-2">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                  <span className="text-xs text-white/45 font-medium leading-tight">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Professional info card */}
            <div className="glass-card-accent rounded-2xl p-6 space-y-4">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#C0152A]/80">Specialization</p>
              <div className="space-y-3">
                {[
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
                      </svg>
                    ),
                    title: 'Audience & Engagement Analysis',
                    desc: 'Content performance reporting & channel growth insights',
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>
                      </svg>
                    ),
                    title: 'Sales & Marketing Analytics',
                    desc: 'Campaign evaluation, KPI dashboards & inventory tracking',
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>
                      </svg>
                    ),
                    title: 'Data Visualization & Reporting',
                    desc: 'Power BI & Excel dashboards, weekly & monthly reports',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <span className="text-[#C0152A] mt-0.5 shrink-0">{item.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-white/90">{item.title}</p>
                      <p className="text-xs text-white/45 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}