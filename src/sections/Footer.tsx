import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Linkedin, Instagram, Youtube } from '../components/SocialIcons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const footerLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Experience', href: '#experience' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="relative bg-[#0B1120] border-t border-white/5 pt-16 pb-12 px-6 sm:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Top Segment */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start select-none">
            <span className="text-lg font-black tracking-widest font-display text-white">
              ATUL WAGHMARE
            </span>
            <span className="text-[9px] tracking-[0.35em] text-[#CBD5E1] uppercase font-light -mt-0.5">
              Creative Producer & Content Strategist
            </span>
          </div>

          {/* Quick Nav Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            {footerLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-[#CBD5E1] hover:text-[#38BDF8] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to Top */}
          <button
            onClick={handleScrollToTop}
            className="p-3 rounded-full border border-white/10 hover:border-[#38BDF8] text-slate-400 hover:text-white bg-white/5 hover:bg-[#2563EB]/15 hover:scale-105 active:scale-95 transition-all duration-300 shadow-md"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-white/5 w-full mb-8" />

        {/* Bottom Segment */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Copyright */}
          <p className="text-xs text-slate-500 font-light font-sans">
            © {currentYear} Atul Waghmare. All rights reserved.
          </p>

          {/* Socials */}
          <div className="flex gap-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-[#38BDF8] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-[#38BDF8] transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-[#38BDF8] transition-colors"
              aria-label="YouTube"
            >
              <Youtube size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
