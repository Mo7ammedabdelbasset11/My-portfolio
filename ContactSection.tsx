'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    /* Backend integration point — connect to email service or API here */
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: '', email: '', message: '' });
  };

  const contactLinks = [
    {
      label: 'Email',
      value: 'mo.abdop321@gmail.com',
      href: 'mailto:mo.abdop321@gmail.com',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
        </svg>
      ),
      color: '#C0152A',
    },
    {
      label: 'Phone',
      value: '(+20) 01108132929',
      href: 'tel:+201108132929',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
      ),
      color: '#27AE60',
    },
    {
      label: 'Location',
      value: 'Egypt — Beni Suef',
      href: '#',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      color: '#56CCF2',
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-20 lg:py-28 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          {/* Left: Contact info */}
          <div
            className="animate-on-scroll opacity-100"
            style={{ animation: 'fadeSlideIn 1s ease-out 0.1s both', animationPlayState: 'paused' }}
          >
            <div className="section-label mb-6">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Get In Touch
            </div>

            <h2
              className="font-display font-semibold text-white leading-tight mb-4"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}
            >
              Let's work on
              <br />
              <span className="italic font-light text-white/65">your data together</span>
            </h2>

            <div className="accent-line mb-8" />

            <p className="text-sm text-white/55 leading-relaxed mb-8 max-w-sm">
              Whether you need a Power BI dashboard, a deep-dive analysis, or help
              structuring your data — I'm available for freelance projects and full-time
              opportunities.
            </p>

            {/* Contact links */}
            <div className="space-y-4">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 glass-card rounded-xl px-5 py-4 group hover:border-white/20 transition-all duration-200"
                >
                  <span
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
                    style={{ background: `${link.color}18`, color: link.color }}
                  >
                    {link.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold tracking-widest uppercase text-white/35">{link.label}</p>
                    <p className="text-sm font-medium text-white/75 group-hover:text-white transition-colors truncate">
                      {link.value}
                    </p>
                  </div>
                  <svg
                    width="14" height="14"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round"
                    className="text-white/25 group-hover:text-white/60 transition-colors shrink-0"
                  >
                    <path d="M7 17 17 7M7 7h10v10"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact form */}
          <div
            className="animate-on-scroll opacity-100"
            style={{ animation: 'fadeSlideIn 1s ease-out 0.3s both', animationPlayState: 'paused' }}
          >
            <div className="glass-card rounded-2xl p-6 lg:p-8">
              <h3 className="font-display font-semibold text-white text-xl mb-6">Send a Message</h3>

              {submitted && (
                <div className="mb-6 glass-card-accent rounded-xl px-4 py-3 flex items-center gap-3">
                  <span className="text-[#27AE60]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                  </span>
                  <p className="text-sm text-white/80">Message sent! I'll get back to you soon.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold tracking-widest uppercase text-white/35 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Add Your Name"
                    className="w-full bg-white/[0.04] border border-white/[0.09] rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#C0152A]/50 focus:ring-1 focus:ring-[#C0152A]/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-widest uppercase text-white/35 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full bg-white/[0.04] border border-white/[0.09] rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#C0152A]/50 focus:ring-1 focus:ring-[#C0152A]/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-widest uppercase text-white/35 mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell me about your project or what kind of analysis you need..."
                    className="w-full bg-white/[0.04] border border-white/[0.09] rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#C0152A]/50 focus:ring-1 focus:ring-[#C0152A]/30 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full py-3 text-sm flex items-center justify-center gap-2"
                >
                  Send Message
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 5l7 7-7 7"/>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}