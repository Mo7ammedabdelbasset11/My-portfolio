'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef?.current) return;
      const scrollY = window.scrollY;
      const progress = Math.min(scrollY / 900, 1);
      const blur = progress * 22;
      const brightness = 0.55 - progress * 0.3;
      const scale = 1 + progress * 0.06;
      bgRef.current.style.filter = `blur(${blur}px) brightness(${brightness})`;
      bgRef.current.style.transform = `scale(${scale})`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full bg-cover bg-center z-0 will-change-transform"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop')`,
          filter: 'blur(0px) brightness(0.55)',
        }}
        aria-hidden="true"
      />
      {/* Gradient overlays */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'linear-gradient(to top, #0A0A0A 0%, rgba(10,10,10,0.7) 40%, rgba(10,10,10,0.2) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'radial-gradient(ellipse at 60% 50%, rgba(192,21,42,0.08) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-end">
          {/* Left: Headline */}
          <div
            className="opacity-0"
            style={{ animation: 'slideInBlur 1.1s ease-out 0.3s forwards' }}
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-1.5 mb-6 opacity-0"
              style={{ animation: 'fadeInUp 0.7s ease-out 0.1s forwards' }}
            >
              <span
                className="w-2 h-2 rounded-full bg-[#C0152A]"
                style={{ animation: 'pulseRed 2s ease-in-out infinite' }}
              />
              <span className="text-xs font-semibold tracking-widest uppercase text-white/70">
                Available for Work
              </span>
            </div>

            <h1
              className="font-display font-semibold leading-[0.92] tracking-tight text-white mb-6"
              style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}
            >
              <span style={{ color: '#8B0000' }}>Stop</span>
              <br />
              <span className="italic font-light text-white/80">Guessing</span>
              <br />
              <span
                style={{
                  backgroundImage: 'linear-gradient(135deg, #057a32ff, #088247ff, #058612ff)',
                  backgroundSize: '200% auto',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Start 
              </span>
              <br />
              Using Data
            </h1>

            <p
              className="text-lg text-white/60 leading-relaxed max-w-md mb-8 opacity-0"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.7s forwards' }}
            >
              Data Analyst specialized in business intelligence and performance analysis —
              turning raw numbers into decisions that drive real results.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-wrap gap-4 items-center opacity-0"
              style={{ animation: 'fadeInScale 0.8s ease-out 0.9s forwards' }}
            >
              <button
                className="btn-primary px-7 py-3 text-sm flex items-center gap-2"
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore My Projects
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7"/>
                </svg>
              </button>
              <button
                className="btn-ghost px-6 py-3 text-sm flex items-center gap-2"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get In Touch
              </button>
            </div>

            {/* Stats bar */}
            <div
              className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-white/[0.08] opacity-0"
              style={{ animation: 'fadeInUp 0.7s ease-out 1.1s forwards' }}
            >
              {[
                { value: '2+', label: 'Years Experience' },
                { value: '12+', label: 'Dashboards Delivered' },
                { value: '5', label: 'Core Tools' },
              ]?.map((stat) => (
                <div key={stat?.label} className="flex flex-col">
                  <span className="font-display font-semibold text-3xl text-white">{stat?.value}</span>
                  <span className="text-xs text-white/45 font-medium mt-0.5">{stat?.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Profile Photo */}
          <div
            className="flex justify-center lg:justify-end opacity-0"
            style={{ animation: 'fadeInSlide 1s ease-out 0.5s forwards' }}
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div
                className="absolute -inset-3 rounded-3xl profile-ring"
                style={{
                  background: 'linear-gradient(135deg, rgba(192,21,42,0.4), rgba(192,21,42,0.05), rgba(192,21,42,0.4))',
                  borderRadius: '28px',
                }}
                aria-hidden="true"
              />
              {/* Photo container */}
              <div
                className="relative overflow-hidden"
                style={{
                  width: 'clamp(260px, 30vw, 380px)',
                  height: 'clamp(320px, 38vw, 460px)',
                  borderRadius: '24px',
                  border: '1px solid rgba(192,21,42,0.3)',
                }}
              >
                <AppImage
                  src="/assets/images/Untitled-1774933070419.jpeg"
                  alt="Mohammed Abdelbasset - Data Analyst portrait"
                  fill
                  className="object-cover object-center"
                  priority
                />
                {/* Subtle gradient on photo bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1/3"
                  style={{
                    background: 'linear-gradient(to top, rgba(10,10,10,0.6), transparent)',
                  }}
                  aria-hidden="true"
                />
              </div>

              {/* Floating badge - Tools */}
              <div
                className="absolute -left-6 top-1/3 glass-card rounded-2xl px-4 py-3 dashboard-float"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[#C0152A]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">Power BI</p>
                    <p className="text-[10px] text-white/45">Expert Level</p>
                  </div>
                </div>
              </div>

              {/* Floating badge - Insight */}
              <div
                className="absolute -right-6 bottom-1/4 glass-card rounded-2xl px-4 py-3 dashboard-float-delay"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[#C0152A]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">SQL & DAX</p>
                    <p className="text-[10px] text-white/45">Advanced</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-0"
        style={{ animation: 'fadeInUp 0.7s ease-out 1.5s forwards' }}
        aria-hidden="true"
      >
        <span className="text-[10px] font-semibold tracking-widest uppercase text-white/30">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  );
}