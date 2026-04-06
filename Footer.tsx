import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <AppLogo size={28} />
          <span className="font-body text-sm text-white/40">
            © 2026 Mohammed Abdelbasset
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#about" className="text-sm text-white/40 hover:text-white/70 transition-colors font-medium">About</a>
          <a href="#projects" className="text-sm text-white/40 hover:text-white/70 transition-colors font-medium">Projects</a>
          <a href="#contact" className="text-sm text-white/40 hover:text-white/70 transition-colors font-medium">Contact</a>
          <span className="text-white/20">·</span>
          <a href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors font-medium">Privacy</a>
        </div>
      </div>
    </footer>
  );
}