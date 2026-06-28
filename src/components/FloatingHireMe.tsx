import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

export const FloatingHireMe: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 30 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed bottom-6 right-6 z-40"
        >
          <a
            href="#contact"
            className="flex items-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-[#F8FAFC] font-semibold text-sm shadow-[0_10px_25px_rgba(37,99,235,0.4)] hover:shadow-[0_15px_30px_rgba(37,99,235,0.6)] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 group font-display"
          >
            <MessageSquare size={16} className="animate-pulse" />
            <span>Hire Me</span>
            <span className="inline-block w-2 h-2 rounded-full bg-[#10B981] group-hover:scale-125 transition-transform" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
