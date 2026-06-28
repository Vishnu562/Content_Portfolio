import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';

export const Education: React.FC = () => {
  const educationList = [
    {
      degree: 'Master of Arts (M.A.)',
      major: 'Mass Communication & Journalism',
      icon: GraduationCap,
      description: 'Specialized in digital media storytelling, broadcast journalism, script designing, and communications research.',
      highlights: ['Video Production & Anchoring', 'Media Ethics & Laws', 'Public Relations & Campaigns']
    },
    {
      degree: 'Bachelor of Vocation (B.Voc.)',
      major: 'Vocational Degree',
      icon: Award,
      description: 'Focused on hands-on practical media application, digital content creation, editing workflows, and camera operations.',
      highlights: ['Practical Videography', 'Digital Audio Editing', 'Technical Media Writing']
    }
  ];

  return (
    <section
      id="education"
      className="relative py-24 px-6 sm:px-8 bg-[#0B1120] overflow-hidden"
    >
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#2563EB]/5 rounded-full blur-[80px]" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-[0.3em] text-[#38BDF8] uppercase block mb-3 font-semibold">
            Qualifications
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white">
            Education
          </h2>
          <div className="h-[3px] bg-gradient-to-r from-[#2563EB] to-[#38BDF8] mx-auto mt-4 rounded-full w-[80px]" />
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {educationList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative glass-card p-8 rounded-2xl border border-white/5 bg-slate-950/20 hover:border-[#38BDF8]/20 flex flex-col justify-between h-full"
                whileHover={{ y: -5 }}
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div className="p-3 rounded-xl bg-blue-500/10 text-[#38BDF8] group-hover:scale-110 transition-transform">
                      <Icon size={22} />
                    </div>
                    <span className="text-xs font-mono text-slate-500 font-bold">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-display text-white mb-1 group-hover:text-[#38BDF8] transition-colors">
                    {item.degree}
                  </h3>
                  
                  <p className="text-sm font-semibold text-slate-400 font-display mb-4">
                    {item.major}
                  </p>

                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed font-light mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Highlights badges */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {item.highlights.map((hl, hIdx) => (
                    <span
                      key={hIdx}
                      className="text-[10px] font-mono font-medium px-2 py-1 rounded-md bg-white/5 text-[#CBD5E1] border border-white/5"
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
