import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1200; // ms
    const interval = 20; // update speed
    const steps = duration / interval;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const nextProgress = Math.min(Math.round((step / steps) * 100), 100);
      setProgress(nextProgress);

      if (nextProgress === 100) {
        clearInterval(timer);
        setTimeout(() => {
          onComplete();
        }, 400);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1120] text-[#F8FAFC]"
    >
      <div className="flex flex-col items-center max-w-md w-full px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <span className="text-sm font-semibold tracking-[0.3em] text-[#38BDF8] uppercase block mb-2">
            Storytelling • Media • Production
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-widest font-display text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#38BDF8]">
            ATUL WAGHMARE
          </h1>
          <p className="text-xs tracking-[0.2em] text-[#CBD5E1] uppercase mt-2 font-light">
            Creative Portfolio
          </p>
        </motion.div>

        {/* Progress Bar */}
        <div className="w-full h-[2px] bg-slate-800/80 rounded-full overflow-hidden relative mb-3">
          <div
            className="h-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage Counter */}
        <div className="flex justify-between w-full text-slate-500 font-mono text-xs">
          <span>INITIALIZING EXPERIENCE</span>
          <span>{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
};
