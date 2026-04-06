'use client';

import React, { useEffect, useRef } from 'react';

interface Project {
  id: number;
  title: string;
  category: string;
  tool: string;
  toolColor: string;
  businessProblem: string;
  dataSource: string;
  toolsUsed: string[];
  insights: string[];
  impact: string;
  accentColor: string;
  icon: React.ReactNode;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Audience & Engagement Analysis',
    category: 'Freelance — Content Creators',
    tool: 'Power BI + Excel',
    toolColor: '#F2C94C',
    businessProblem:
      'Content creators Joe Hattab and Tarek Habib needed data-driven insights to understand audience behavior, improve content performance, and grow their channels.',
    dataSource: 'Platform analytics exports, audience demographic data, engagement metrics',
    toolsUsed: ['Power BI', 'Excel', 'Data Visualization'],
    insights: [
      'Identified trends that improved content performance and reach',
      'Delivered weekly and monthly analytical reports for video strategy decisions',
      'Built visualization dashboards to track audience growth and engagement KPIs',
    ],
    impact: 'Supported channel growth decisions through consistent data-driven reporting',
    accentColor: '#F2C94C',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Sales & Marketing Dashboard',
    category: 'Brand Town Team — Clothing Brand',
    tool: 'Power BI + Excel',
    toolColor: '#56CCF2',
    businessProblem:
      'Brand Town Team needed a structured way to evaluate campaign performance, track inventory movement, and understand customer behavior across their clothing brand.',
    dataSource: 'Sales records, marketing campaign data, inventory sheets, customer data',
    toolsUsed: ['Power BI', 'Excel', 'SQL', 'Data Cleaning'],
    insights: [
      'Collected, cleaned, and analyzed sales and marketing data to evaluate campaign performance',
      'Designed dashboards and KPIs to track growth, inventory movement, and customer behavior',
      'Helped improve marketing ROI through data-driven insights',
    ],
    impact: 'Enabled data-driven marketing decisions and improved campaign evaluation',
    accentColor: '#56CCF2',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
  },
  {
    id: 3,
    title: 'KPI & Performance Reporting',
    category: 'Business Intelligence',
    tool: 'Power BI',
    toolColor: '#E8740C',
    businessProblem:
      'Stakeholders required clear, recurring performance reports to monitor key metrics and support strategic decisions on growth and operations.',
    dataSource: 'Business performance data, KPI targets, operational metrics',
    toolsUsed: ['Power BI', 'Excel', 'Data Visualization', 'Reporting'],
    insights: [
      'Designed KPI dashboards to track business growth and operational performance',
      'Delivered structured weekly and monthly reports for decision-making support',
      'Translated complex data into clear visual stories for non-technical stakeholders',
    ],
    impact: 'Provided consistent, actionable reporting that supported strategic planning',
    accentColor: '#E8740C',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Data Cleaning & Transformation',
    category: 'Data Preparation',
    tool: 'SQL + Excel',
    toolColor: '#BB6BD9',
    businessProblem:
      'Raw data from multiple sources required thorough cleaning, transformation, and structuring before it could be used for reliable analysis and reporting.',
    dataSource: 'Raw CSV exports, database tables, Excel sheets from various business sources',
    toolsUsed: ['SQL', 'Excel', 'Python', 'Power Query'],
    insights: [
      'Cleaned and standardized datasets from multiple sources for consistent analysis',
      'Applied data transformation techniques to prepare data for visualization',
      'Ensured data quality and accuracy before reporting and dashboard creation',
    ],
    impact: 'Delivered clean, reliable datasets enabling accurate business insights',
    accentColor: '#BB6BD9',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>
      </svg>
    ),
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <div
      className="project-card p-6 lg:p-8 animate-on-scroll opacity-100 flex flex-col h-full"
      style={{
        animation: `fadeSlideIn 1s ease-out ${0.1 + index * 0.15}s both`,
        animationPlayState: 'paused',
      }}
    >
      {/* Card header */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: `${project.accentColor}18`, color: project.accentColor }}
          >
            {project.icon}
          </div>
          <div>
            <span
              className="text-[10px] font-semibold tracking-widest uppercase"
              style={{ color: project.accentColor }}
            >
              {project.category}
            </span>
            <h3 className="font-display font-semibold text-white leading-tight text-lg mt-0.5">
              {project.title}
            </h3>
          </div>
        </div>
        <span
          className="shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold"
          style={{
            background: `${project.accentColor}15`,
            color: project.accentColor,
            border: `1px solid ${project.accentColor}30`,
          }}
        >
          {project.tool}
        </span>
      </div>

      {/* Business problem */}
      <div className="mb-5">
        <p className="text-[11px] font-semibold tracking-widest uppercase text-white/30 mb-2">Overview</p>
        <p className="text-sm text-white/60 leading-relaxed">{project.businessProblem}</p>
      </div>

      {/* Data source */}
      <div className="mb-5">
        <p className="text-[11px] font-semibold tracking-widest uppercase text-white/30 mb-2">Data Source</p>
        <p className="text-sm text-white/55 leading-relaxed">{project.dataSource}</p>
      </div>

      {/* Tools used */}
      <div className="mb-5">
        <p className="text-[11px] font-semibold tracking-widest uppercase text-white/30 mb-2">Tools Used</p>
        <div className="flex flex-wrap gap-2">
          {project.toolsUsed.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>

      {/* Key insights */}
      <div className="mb-5 flex-1">
        <p className="text-[11px] font-semibold tracking-widest uppercase text-white/30 mb-3">Key Activities</p>
        <ul className="space-y-2">
          {project.insights.map((insight) => (
            <li key={insight} className="flex items-start gap-2 text-sm text-white/60">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C0152A] shrink-0 mt-1.5" />
              {insight}
            </li>
          ))}
        </ul>
      </div>

      {/* Impact */}
      <div
        className="mt-auto pt-4 border-t flex items-center gap-3"
        style={{ borderColor: `${project.accentColor}25` }}
      >
        <span
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: `${project.accentColor}18`, color: project.accentColor }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </span>
        <p className="text-sm font-semibold" style={{ color: project.accentColor }}>
          {project.impact}
        </p>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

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
    <section id="projects" ref={sectionRef} className="py-20 lg:py-28 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          className="mb-14 animate-on-scroll opacity-100"
          style={{ animation: 'fadeSlideIn 1s ease-out 0.1s both', animationPlayState: 'paused' }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <div className="section-label mb-5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                Experience & Projects
              </div>
              <h2
                className="font-display font-semibold text-white leading-tight"
                style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}
              >
                Real-world projects,
                <br />
                <span className="italic font-light text-white/65">real business impact</span>
              </h2>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}