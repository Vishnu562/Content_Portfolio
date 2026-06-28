import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';

export const AboutMe: React.FC = () => {
  const milestones = [
    {
      year: '03/2026-06/2026',
      role: 'Anchor & Script Writer',
      company: 'Boss Wallah Media',
      description: 'Hosting, scripting, and strategy for finance, news, and informative videos yielding millions of impressions.'
    },
    {
      year: '04/2024-03/2026',
      role: 'Social Media Executive',
      company: 'Sakal Media',
      description: 'Creating organic platform strategies across YouTube, Facebook, and Instagram to boost brand reach.'
    },
     {
      year: '02/2024-03/2024',
      role: 'Content Writer & Anchor',
      company: 'Navi Arthkranti',
      description: 'Drafting viral scripts, writing web publications, and hosting news and entertainment segments.'
    },
     {
      year: '04/2023-12/2023',
      role: 'Senior Content Editor',
      company: 'Maha Sports',
      description: 'Created high-quality sports content for digital platforms, researched, wrote and edited sports articles and managed content publishing workflows.'
    },
    {
      year: '02/2021-04/2023',
      role: 'Senior Content Writer & Publisher',
      company: 'Dainik Bombabomb',
      description: 'Wrote digital stories,features articles and created scripts for youtube content.'
    },
     {
      year: '09/2019-10/2023',
      role: 'Senior Content Writer & Publisher',
      company: 'Maha Sports',
      description: 'Produced sports-related articles and managed publishing workflows and editorial schedules.'
    },
   
  ];

  const coreSkills = [
    'Digital Media Strategy',
    'High-Retention Script Writing',
    'Video Production & Hosting',
    'Social Media Algorithms',
    'Audience Retention Analysis',
    'Publishing & Editing operations'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section
      id="about"
      className="relative py-24 bg-[#111827]/40 overflow-hidden px-6 sm:px-8 border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono tracking-[0.3em] text-[#38BDF8] uppercase block mb-3 font-semibold"
          >
            Behind the Scenes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-extrabold font-display text-transparent bg-clip-text bg-gradient-to-r from-[#F8FAFC] via-[#CBD5E1] to-white"
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-[#2563EB] to-[#38BDF8] mx-auto mt-4 rounded-full"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start"
        >
          {/* Left: Biography Narrative */}
          <div className="lg:col-span-6 flex flex-col text-left">
            <motion.h3
              variants={itemVariants}
              className="text-2xl font-bold font-display mb-6 text-[#F8FAFC]"
            >
              Building digital stories that educate, influence, and connect.
            </motion.h3>

            <motion.p
              variants={itemVariants}
              className="text-[#CBD5E1] leading-relaxed text-sm sm:text-base mb-6 font-light"
            >
              Hello! I'm Atul Waghmare, a digital storyteller and creative producer with over 6 years of expertise operating at the intersection of media creation, script writing, video anchoring, and digital content distribution.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-[#CBD5E1] leading-relaxed text-sm sm:text-base mb-8 font-light"
            >
              My journey has been defined by creating highly informative and entertaining content that drives engagement across YouTube, Instagram, Facebook, and news outlets. By blending deep research with high-retention script structures, I build narratives that make complicated financial schemes, public policies, and sports stories accessible to millions of viewers.
            </motion.p>

            {/* Core Competencies badges */}
            <motion.div variants={itemVariants} className="mb-8">
              <h4 className="text-xs font-mono uppercase text-[#38BDF8] tracking-widest mb-4 font-bold">
                Focus Areas
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {coreSkills.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-[#CBD5E1] text-sm"
                  >
                    <CheckCircle size={16} className="text-[#10B981] flex-shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Micro stats inside About Me */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8"
            >
              <div className="text-left">
                <p className="text-3xl font-extrabold text-white font-display">6+</p>
                <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Years Exp</p>
              </div>
              <div className="text-left">
                <p className="text-3xl font-extrabold text-white font-display">500K+</p>
                <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Video Views</p>
              </div>
              <div className="text-left">
                <p className="text-3xl font-extrabold text-white font-display">100+</p>
                <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Scripts</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Career growth Timeline */}
          <div className="lg:col-span-6">
            <motion.h3
              variants={itemVariants}
              className="text-xl font-bold font-display text-[#F8FAFC] text-left mb-8 flex items-center gap-2"
            >
              <Award size={20} className="text-[#38BDF8]" />
              <span>Timeline of Growth</span>
            </motion.h3>

            <div className="relative border-l border-white/10 ml-4 md:ml-6 pl-6 md:pl-8 space-y-8 text-left">
              {milestones.map((milestone, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="relative group"
                >
                  {/* Timeline point */}
                  <span className="absolute -left-[35px] md:-left-[43px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#111827] border-2 border-slate-700 group-hover:border-[#38BDF8] transition-colors">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>

                  <span className="text-xs font-mono text-[#38BDF8] font-semibold">
                    {milestone.year}
                  </span>
                  
                  <h4 className="text-lg font-bold text-[#F8FAFC] mt-1 font-display">
                    {milestone.role}
                  </h4>
                  
                  <p className="text-xs text-slate-400 font-medium">
                    {milestone.company}
                  </p>
                  
                  <p className="text-sm text-[#CBD5E1] mt-2 font-light leading-relaxed">
                    {milestone.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
