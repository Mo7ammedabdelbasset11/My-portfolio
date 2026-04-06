import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import DashboardShowcase from './components/DashboardShowcase';
import ContactSection from './components/ContactSection';

export default function Homepage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] overflow-x-hidden">
      {/* Noise texture overlay */}
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <DashboardShowcase />
      <ContactSection />
      <Footer />
    </main>
  );
}