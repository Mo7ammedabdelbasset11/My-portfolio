'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface DashboardPreview {
  id: number;
  title: string;
  subtitle: string;
  color: string;
  metrics: { label: string; value: string; trend: string; up: boolean }[];
  chartBars: number[];
  tag: string;
}

const dashboards: DashboardPreview[] = [
  {
    id: 1,
    title: 'Sales Performance',
    subtitle: 'Power BI · Regional Analysis',
    color: '#C0152A',
    tag: 'Power BI',
    metrics: [
      { label: 'Total Revenue', value: '$4.2M', trend: '+18%', up: true },
      { label: 'Avg Order Value', value: '$847', trend: '+6%', up: true },
      { label: 'Churn Rate', value: '8.3%', trend: '-2%', up: false },
    ],
    chartBars: [45, 62, 38, 78, 55, 90, 67, 82, 48, 70, 85, 93],
  },
  {
    id: 2,
    title: 'Procurement Insights',
    subtitle: 'SQL + Excel · Spend Analysis',
    color: '#56CCF2',
    tag: 'SQL + Excel',
    metrics: [
      { label: 'Total Spend', value: '$1.8M', trend: '-15%', up: false },
      { label: 'Active Vendors', value: '187', trend: '-23', up: false },
      { label: 'On-Time Delivery', value: '94%', trend: '+8%', up: true },
    ],
    chartBars: [80, 65, 90, 45, 72, 58, 83, 70, 60, 88, 75, 92],
  },
  {
    id: 3,
    title: 'Customer Segments',
    subtitle: 'Tableau · RFM Analysis',
    color: '#E8740C',
    tag: 'Tableau',
    metrics: [
      { label: 'Active Customers', value: '12.4K', trend: '+31%', up: true },
      { label: 'Repeat Rate', value: '42%', trend: '+12%', up: true },
      { label: 'LTV Avg', value: '$1,240', trend: '+19%', up: true },
    ],
    chartBars: [55, 72, 48, 85, 63, 78, 52, 90, 68, 75, 82, 95],
  },
];

const realDashboards = [
  {
    id: 'real-1',
    src: '/assets/images/Untitled-1774934346741.jpeg',
    alt: 'Employee Performance Dashboard - لوحة أداء الموظفين: A bilingual Power BI dashboard showing employee KPIs, performance scores, department breakdowns, and HR analytics with Arabic and English labels',
    title: 'Employee Performance Dashboard',
    subtitle: 'لوحة أداء الموظفين',
    tag: 'Power BI',
    tagColor: '#C0152A',
  },
  {
    id: 'real-2',
    src: '/assets/images/Untitled-1774934496046.jpeg',
    alt: 'Financial Analysis Dashboard: A comprehensive Power BI dashboard displaying financial KPIs, revenue trends, expense breakdowns, profit margins, and budget vs actual comparisons with interactive charts',
    title: 'Financial Analysis Dashboard',
    subtitle: 'لوحة التحليل المالي',
    tag: 'Power BI',
    tagColor: '#C0152A',
  },
  {
    id: 'real-3',
    src: '/assets/images/Untitled-1774934552339.jpeg',
    alt: 'Vrinda Store Dashboard: An Excel-based sales analytics dashboard for Vrinda Store showing order trends, sales by channel, top states, age-gender breakdown, and monthly revenue performance',
    title: 'Vrinda Store Dashboard',
    subtitle: 'Sales Analytics · Excel',
    tag: 'Excel',
    tagColor: '#C0152A',
  },
  {
    id: 'real-4',
    src: '/assets/images/Untitled-1774934643627.jpeg',
    alt: 'Apple Mobile Applications Analysis Dashboard: A data analysis dashboard showcasing Apple mobile app metrics, performance indicators, category breakdowns, and key insights',
    title: 'Apple Mobile Applications Analysis',
    subtitle: 'Mobile App Analytics',
    tag: 'Data Analysis',
  },
  {
    id: 'real-5',
    src: '/assets/images/Untitled-1774937049258.jpeg',
    alt: 'HR Analytics Dashboard: A comprehensive HR dashboard displaying salary trends, employee counts by department, absence rates, and performance metrics with charts and KPIs',
    title: 'HR Analytics Dashboard',
    subtitle: 'Human Resources Analytics',
    tag: 'HR Analytics',
    tagColor: '#C0152A',
  },
];

function MiniBarChart({ bars, color }: { bars: number[]; color: string }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setAnimated(true);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex items-end gap-1 h-16">
      {bars.map((height, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm transition-all duration-700"
          style={{
            height: animated ? `${height}%` : '4px',
            background: `${color}${i === bars.length - 1 ? 'FF' : '80'}`,
            transitionDelay: `${i * 40}ms`,
          }}
        />
      ))}
    </div>
  );
}

function DashboardCard({ dash, index }: { dash: DashboardPreview; index: number }) {
  return (
    <div
      className="glass-card rounded-2xl overflow-hidden group hover:border-white/20 transition-all duration-300 animate-on-scroll opacity-100"
      style={{
        animation: `fadeSlideIn 1s ease-out ${0.2 + index * 0.15}s both`,
        animationPlayState: 'paused',
      }}
    >
      {/* Card top bar */}
      <div
        className="h-1 w-full"
        style={{ background: `linear-gradient(90deg, ${dash.color}, transparent)` }}
      />

      <div className="p-5 lg:p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <span
              className="text-[10px] font-semibold tracking-widest uppercase"
              style={{ color: dash.color }}
            >
              {dash.tag}
            </span>
            <h3 className="font-display font-semibold text-white text-lg mt-0.5">{dash.title}</h3>
            <p className="text-xs text-white/40 mt-0.5">{dash.subtitle}</p>
          </div>
          {/* Simulated controls */}
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: dash.color }} />
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {dash.metrics.map((metric) => (
            <div key={metric.label} className="bg-white/[0.03] rounded-xl p-3">
              <p className="text-[10px] text-white/35 font-medium mb-1 leading-tight">{metric.label}</p>
              <p className="text-sm font-semibold text-white">{metric.value}</p>
              <p
                className="text-[10px] font-semibold mt-0.5"
                style={{ color: metric.up ? '#27AE60' : '#C0152A' }}
              >
                {metric.trend}
              </p>
            </div>
          ))}
        </div>

        {/* Mini bar chart */}
        <div className="bg-white/[0.03] rounded-xl p-3">
          <p className="text-[10px] text-white/30 font-medium mb-2">Monthly Trend</p>
          <MiniBarChart bars={dash.chartBars} color={dash.color} />
        </div>
      </div>
    </div>
  );
}

export default function DashboardShowcase() {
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
    <section id="dashboards" ref={sectionRef} className="py-20 lg:py-28 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          className="text-center max-w-2xl mx-auto mb-14 animate-on-scroll opacity-100"
          style={{ animation: 'fadeSlideIn 1s ease-out 0.1s both', animationPlayState: 'paused' }}
        >
          <div className="section-label mb-5 inline-flex">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
            </svg>
            Dashboard Showcase
          </div>
          <h2
            className="font-display font-semibold text-white leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}
          >
            Interactive dashboards
            <br />
            <span className="italic font-light text-white/65">built for decision-makers</span>
          </h2>
          <p className="text-sm text-white/45 mt-4 leading-relaxed">
            Every dashboard is designed with the end user in mind — clean, actionable, and fast.
            These previews represent real analytical work.
          </p>
        </div>

        {/* Real Dashboard Screenshots */}
        <div className="mb-10 space-y-6">
          {realDashboards.map((item, index) => (
            <div
              key={item.id}
              className="glass-card rounded-2xl overflow-hidden group animate-on-scroll opacity-100"
              style={{ animation: `fadeSlideIn 1s ease-out ${0.15 + index * 0.15}s both`, animationPlayState: 'paused' }}
            >
              {/* Top accent bar */}
              <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${item.tagColor}, transparent)` }} />
              <div className="p-5 lg:p-6">
                {/* Card header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span
                      className="text-[10px] font-semibold tracking-widest uppercase"
                      style={{ color: item.tagColor }}
                    >
                      {item.tag}
                    </span>
                    <h3 className="font-display font-semibold text-white text-lg mt-0.5">{item.title}</h3>
                    <p className="text-xs text-white/40 mt-0.5">{item.subtitle}</p>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.tagColor }} />
                  </div>
                </div>
                {/* Screenshot */}
                <div className="relative w-full rounded-xl overflow-hidden border border-white/[0.08] group-hover:border-white/20 transition-all duration-300" style={{ aspectRatio: '16/9' }}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
                  />
                  {/* Subtle overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dashboard cards — 3 col grid */}
        {/* Row audit: Row 1: [dash 0 col-span-1] + [dash 1 col-span-1] + [dash 2 col-span-1] = 3/3 ✓ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dashboards.map((dash, i) => (
            <DashboardCard key={dash.id} dash={dash} index={i} />
          ))}
        </div>

        {/* Experience / Case Studies strip */}
        <div
          className="mt-14 glass-card-accent rounded-2xl p-6 lg:p-8 animate-on-scroll opacity-100"
          style={{ animation: 'fadeSlideIn 1s ease-out 0.5s both', animationPlayState: 'paused' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="section-label mb-4">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                </svg>
                Practical Experience
              </div>
              <h3
                className="font-display font-semibold text-white leading-tight mb-4"
                style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2rem)' }}
              >
                Freelance & independent
                <br />
                <span className="italic font-light text-white/65">data analysis work</span>
              </h3>
              <p className="text-sm text-white/55 leading-relaxed">
                Beyond structured projects, I've delivered end-to-end analytical solutions for
                small businesses and independent clients — from raw data collection to final
                dashboard delivery. Each engagement sharpened my ability to communicate
                insights to non-technical stakeholders.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>
                    </svg>
                  ),
                  title: 'End-to-End Delivery',
                  desc: 'From raw CSV to polished dashboard',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                    </svg>
                  ),
                  title: 'Fast Turnaround',
                  desc: 'Structured process, reliable timelines',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                  ),
                  title: 'Stakeholder-Ready',
                  desc: 'Clear visuals for non-technical audiences',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                  ),
                  title: 'Results-Focused',
                  desc: 'Every analysis tied to a business outcome',
                },
              ].map((item) => (
                <div key={item.title} className="glass-card rounded-xl p-4">
                  <span className="text-[#C0152A] mb-2 block">{item.icon}</span>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-[11px] text-white/40 mt-0.5">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}