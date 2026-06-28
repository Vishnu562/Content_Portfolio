import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare } from 'lucide-react';

export const Hero: React.FC = () => {
  const roles = [
    'Creative Producer',
    'Script Writer',
    'Content Strategist',
    'Video Host',
    'Digital Storyteller',
    'Content Producer'
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const fullText = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 30 : 80;

    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleTyping, typingSpeed);
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

//   const handleDownloadResume = () => {
//     // Generate a simple simulated CV download
//     const cvText = `ATUL WAGHMARE - RESUME
// Email: atulwaghmare239@gmail.com
// Phone: +91 9579134933
// Location: Pune, Maharashtra, India

// SUMMARY:
// 6+ years of experience as a Creative Producer, Content Strategist, Script Writer, Video Host, and Anchor in Digital Media.

// EXPERIENCE:
// - Boss Wallah Media: Anchor & Script Writer
// - Sakal Media: Social Media Executive
// - Navi Arthkranti: Content Writer & Anchor
// - Maha Sports: Senior Content Editor / Writer & Publisher
// - Dainik Bombabomb: Senior Content Writer & Publisher

// EDUCATION:
// - Master of Arts in Mass Communication & Journalism
// - Bachelor of Vocation
// `;
//     const blob = new Blob([cvText], { type: 'text/plain' });
//     const url = URL.createObjectURL(blob);
//     const link = document.createElement('a');
//     link.href = url;
//     link.download = 'Atul_Waghmare_Resume.txt';
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

  return (
    <section
      id="home"
      className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-16 overflow-hidden px-6 sm:px-8"
    >
      {/* Background Abstract Shapes with Motion */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 50, -50, 0],
            y: [0, -50, 50, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-40 -left-40 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            x: [0, -60, 60, 0],
            y: [0, 60, -60, 0],
            scale: [1, 0.8, 1.1, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-[#38BDF8]/10 rounded-full blur-[120px]"
        />
        <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-blue-500/20 rounded-full animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-sky-500/20 rounded-full animate-float" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side Info */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-white/5 border border-white/5 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
            <span className="text-xs font-mono tracking-widest text-[#CBD5E1] uppercase">
              Available for Collaborations
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-display mb-2 text-[#F8FAFC]"
          >
            ATUL WAGHMARE
          </motion.h1>

          {/* Typing Role Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-10 sm:h-12 flex items-center mb-6"
          >
            <p className="text-xl sm:text-3xl font-bold tracking-wide font-display text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-[#2563EB] to-[#38BDF8] bg-[size:200%] animate-pulse">
              {currentText}
              <span className="inline-block w-[3px] h-6 sm:h-8 ml-1 bg-[#38BDF8] animate-pulse" />
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm sm:text-lg leading-relaxed text-[#CBD5E1] max-w-xl mb-8 font-light"
          >
            "Transforming ideas into compelling stories that educate, inspire, and engage millions of viewers through strategic content, impactful scripts, and audience-first storytelling."
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-4 w-full sm:w-auto"
          >
            <a
              href="#portfolio"
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-[#F8FAFC] font-semibold text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105 active:scale-95 transition-all duration-300 group font-display"
            >
              <span>View Portfolio</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>

          

            <a
              href="#contact"
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 border border-slate-800 text-[#CBD5E1] hover:text-[#F8FAFC] font-semibold text-sm hover:border-[#38BDF8] transition-all duration-300 hover:scale-105 active:scale-95 font-display"
            >
              <MessageSquare size={16} />
              <span>Let's Collaborate</span>
            </a>
          </motion.div>
        </div>

        {/* Right Side Portrait Image */}
        
      </div>
    </section>
  );
};
