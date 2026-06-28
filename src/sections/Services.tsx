import React from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Compass,
  Film,
  Tv,
  MessageSquare,
  BarChart,
  HelpCircle,
  ArrowUpRight
} from 'lucide-react';
import { Instagram } from '../components/SocialIcons';

export const Services: React.FC = () => {
  const services = [
    {
      title: 'YouTube Script Writing',
      description: 'End-to-end scripting for educational, financial, or news content. Includes writing strong 30-second hooks, detailed bodies, and clean call-to-actions optimized for high average view duration.',
      icon: FileText
    },
    {
      title: 'Content Strategy',
      description: 'Formulating robust digital roadmaps. We examine search traffic trends, competitor channels, and algorithm parameters to construct a content plan that converts viewers into brand advocates.',
      icon: Compass
    },
    {
      title: 'Creative Production',
      description: 'Supervising the creative cycle of your videos. Designing content briefs, managing narrative flow, checking graphical assets, and ensuring high-quality final cuts.',
      icon: Film
    },
    {
      title: 'Video Hosting & Anchoring',
      description: 'Professional on-camera representation. Delivering scripts with absolute clarity, engaging body language, and high vocal command for financial tutorials, schemes, or local updates.',
      icon: Tv
    },
    {
      title: 'Brand Storytelling',
      description: 'Translating corporate value propositions into emotional, educational customer journeys. Perfect for startups and finance brands seeking trust.',
      icon: MessageSquare
    },
    {
      title: 'Social Media Content',
      description: 'Formatting standard video resources into high-performance vertical assets (Instagram Reels, YouTube Shorts, Facebook videos) to grow organic reach.',
      icon: Instagram
    },
    {
      title: 'Digital Campaign Planning',
      description: 'Mapping multi-channel communication strategies to drive views and inquiries during product launches or schemes.',
      icon: BarChart
    },
    {
      title: 'Content Consultation',
      description: 'One-on-one sessions analyzing your current digital channels. Reviewing click-through rates (CTR), audience drop-offs, and recommending structural changes.',
      icon: HelpCircle
    }
  ];

  return (
    <section
      id="services"
      className="relative py-24 px-6 sm:px-8 bg-[#111827]/40 overflow-hidden border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-[0.3em] text-[#38BDF8] uppercase block mb-3 font-semibold">
            Offerings
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white">
            Professional Services
          </h2>
          <div className="h-[3px] bg-gradient-to-r from-[#2563EB] to-[#38BDF8] mx-auto mt-4 rounded-full w-[80px]" />
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mt-5 font-light">
            Providing end-to-end expertise in digital video production, script design, and audience retention management.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group relative glass-card p-6 rounded-2xl flex flex-col justify-between items-start text-left bg-slate-950/20"
              >
                <div>
                  {/* Top Header inside card */}
                  <div className="flex justify-between items-start w-full mb-6">
                    <div className="p-2.5 rounded-xl bg-blue-500/10 text-[#38BDF8] group-hover:scale-110 transition-transform">
                      <Icon size={20} />
                    </div>
                    <span className="text-xs font-mono text-slate-600 font-bold">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-display mb-3 group-hover:text-[#38BDF8] transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed font-light mb-6">
                    {service.description}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#CBD5E1] group-hover:text-[#38BDF8] transition-colors"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
