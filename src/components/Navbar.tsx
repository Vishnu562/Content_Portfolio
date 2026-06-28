import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Expertise', href: '#expertise', id: 'expertise' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Section tracking
      const scrollPosition = window.scrollY + 200;
      const elements = navLinks.map(link => document.getElementById(link.id));
      
      for (let i = elements.length - 1; i >= 0; i--) {
        const el = elements[i];
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle smooth scroll bypass
  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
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
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? 'py-4 glass-nav shadow-lg'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavLinkClick(e, '#home')}
            className="flex flex-col select-none group"
          >
            <span className="text-xl font-black tracking-widest font-display text-transparent bg-clip-text bg-gradient-to-r from-[#F8FAFC] via-[#38BDF8] to-[#2563EB] group-hover:scale-105 transition-transform duration-300">
              ATUL WAGHMARE
            </span>
            <span className="text-[9px] tracking-[0.35em] text-[#CBD5E1] uppercase font-light -mt-1 group-hover:text-[#38BDF8] transition-colors duration-300">
              Creative Producer
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavLinkClick(e, link.href)}
                    className={`relative text-sm font-medium tracking-wide transition-colors duration-300 ${
                      activeSection === link.id
                        ? 'text-[#38BDF8]'
                        : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {link.label}
                    {activeSection === link.id && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-[#2563EB] to-[#38BDF8] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              onClick={(e) => handleNavLinkClick(e, '#contact')}
              className="text-xs font-semibold uppercase tracking-widest px-5 py-2.5 rounded-full border border-white/10 hover:border-[#38BDF8] hover:text-[#38BDF8] transition-all duration-300 bg-white/5 hover:bg-white/10"
            >
              Let's Talk
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-[#F8FAFC] hover:text-[#38BDF8] transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[80px] z-30 lg:hidden w-full h-[calc(100vh-80px)] bg-[#0B1120]/95 backdrop-blur-xl border-t border-white/5 flex flex-col justify-between p-8"
          >
            <ul className="flex flex-col gap-6 text-2xl font-semibold tracking-wide font-display mt-8">
              {navLinks.map((link, idx) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleNavLinkClick(e, link.href)}
                    className={`flex items-center justify-between py-2 border-b border-white/5 ${
                      activeSection === link.id
                        ? 'text-[#38BDF8]'
                        : 'text-[#CBD5E1]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-xs font-mono text-slate-600">0{idx + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="flex flex-col gap-4 mb-16">
              <a
                href="#contact"
                onClick={(e) => handleNavLinkClick(e, '#contact')}
                className="w-full py-4 text-center rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-[#F8FAFC] font-semibold text-sm shadow-lg shadow-blue-500/20"
              >
                Let's Collaborate
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
