import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Eye, ExternalLink, Calendar, BarChart2 } from 'lucide-react';
import { Youtube } from '../components/SocialIcons';
import { getYouTubeThumbnail } from '../utils/youtube';
import { YouTubeModal } from '../components/YouTubeModal';

interface VideoItem {
  title: string;
  views: string;
  viewsNumber: number; // For sorting/calculation
  role: string;
  url: string;
}

export const FeaturedPortfolio: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<{ url: string; title: string } | null>(null);

  const videos: VideoItem[] = [
    {
      title: 'MSRTC NCMC Smart Card Explainer',
      views: '45K Views',
      viewsNumber: 45000,
      role: 'Anchor & Script Writer',
      url: 'https://www.youtube.com/watch?v=b27l98R-7ug'
    },
    {
      title: 'Union Bank Special Saving Scheme',
      views: '8.3K Views',
      viewsNumber: 8300,
      role: 'Anchor & Script Writer',
      url: 'https://www.youtube.com/watch?v=Egsn97s_cBo'
    },
    {
      title: 'SCSS Post Office Scheme 2026',
      views: '12K Views',
      viewsNumber: 12000,
      role: 'Script Writer & Producer',
      url: 'https://www.youtube.com/watch?v=bbc_Gn5XIag'
    },
    {
      title: 'Bank of Maharashtra MIDS Benefits',
      views: '70K Views',
      viewsNumber: 70000,
      role: 'Anchor & Script Writer',
      url: 'https://www.youtube.com/watch?v=OqepnrSw0mU'
    },
    {
      title: 'Post Office NSC (National Savings Certificate)',
      views: '30K Views',
      viewsNumber: 30000,
      role: 'Script Writer & Host',
      url: 'https://www.youtube.com/watch?v=4oNChuSeXS0'
    },
    {
      title: 'Post Office MIS (Monthly Income Scheme)',
      views: '158K Views',
      viewsNumber: 158000,
      role: 'Anchor, Script Writer & Editor',
      url: 'https://www.youtube.com/watch?v=hSn0toxxOZU'
    },
    {
      title: 'Post Office SCSS Rules & Calculator',
      views: '11K Views',
      viewsNumber: 11000,
      role: 'Anchor & Script Writer',
      url: 'https://www.youtube.com/watch?v=hhtGQqWTdAw'
    },
    {
      title: 'Fixed Deposit New Rules & Rates',
      views: '86K Views',
      viewsNumber: 86000,
      role: 'Anchor & Script Writer',
      url: 'https://www.youtube.com/watch?v=8tj8ZCR068c'
    },
    {
      title: 'NCMC Card Benefits & Online Apply',
      views: '92K Views',
      viewsNumber: 92000,
      role: 'Anchor, Script Writer & Editor',
      url: 'https://www.youtube.com/watch?v=DaFqKLKmUsA'
    }
  ];

  // Statistics calculation
  const totalViews = '562K+';
  const totalVideos = videos.length.toString();
  const highestViews = '158K Views';
  const averageViews = '62.4K';
  const experienceYears = '6+ Years';

  const stats = [
    { label: 'Total Videos', value: totalVideos, icon: Youtube },
    { label: 'Total Views', value: totalViews, icon: Eye },
    { label: 'Highest Performing Video', value: highestViews, icon: BarChart2 },
    { label: 'Average Views', value: averageViews, icon: Play },
    { label: 'Years of Experience', value: experienceYears, icon: Calendar }
  ];

  return (
    <section
      id="portfolio"
      className="relative py-24 px-6 sm:px-8 bg-[#0B1120] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-[0.3em] text-[#38BDF8] uppercase block mb-3 font-semibold">
            Showcase
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white">
            Featured Video Portfolio
          </h2>
          <div className="h-[3px] bg-gradient-to-r from-[#2563EB] to-[#38BDF8] mx-auto mt-4 rounded-full w-[80px]" />
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mt-5 font-light">
            A selection of video assets scripted, produced, or anchored by me, detailing finance and policy schemes that generated high organic viewership.
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="glass-card p-5 rounded-2xl flex flex-col items-center text-center justify-center border border-white/5 hover:border-[#38BDF8]/15"
              >
                <div className="p-2 rounded-lg bg-blue-500/10 text-[#38BDF8] mb-3">
                  <Icon size={18} />
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                  {stat.value}
                </span>
                <span className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider mt-1.5 font-medium leading-tight">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Video Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, idx) => {
            const thumbnail = getYouTubeThumbnail(video.url);
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: (idx % 3) * 0.1 }}
                className="group glass-card rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 flex flex-col h-full bg-slate-950/40"
              >
                {/* Image / Thumbnail Container */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900 group-hover:cursor-pointer"
                  onClick={() => setSelectedVideo({ url: video.url, title: video.title })}
                >
                  <img
                    src={thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Overlay shadow */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      className="w-12 h-12 rounded-full bg-[#2563EB]/90 hover:bg-[#2563EB] text-white flex items-center justify-center shadow-lg cursor-pointer transition-all border border-[#38BDF8]/40"
                    >
                      <Play size={20} className="fill-current ml-1" />
                    </motion.div>
                  </div>
                  
                  {/* Views Badge */}
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md text-xs font-semibold text-white flex items-center gap-1">
                    <Eye size={12} className="text-[#38BDF8]" />
                    <span>{video.views}</span>
                  </div>
                </div>

                {/* Video Info */}
                <div className="p-6 flex flex-col justify-between flex-grow text-left">
                  <div>
                    <span className="text-[11px] font-mono tracking-widest text-[#38BDF8] uppercase font-bold block mb-2">
                      {video.role}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold font-display text-white line-clamp-2 leading-snug hover:text-[#38BDF8] transition-colors cursor-pointer"
                      onClick={() => setSelectedVideo({ url: video.url, title: video.title })}
                    >
                      {video.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                    <button
                      onClick={() => setSelectedVideo({ url: video.url, title: video.title })}
                      className="text-xs font-semibold text-[#CBD5E1] hover:text-white flex items-center gap-1"
                    >
                      Quick Preview
                    </button>
                    
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#38BDF8] hover:text-[#2563EB] flex items-center gap-1 transition-colors"
                    >
                      <span>Watch on YouTube</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* YouTube Modal */}
      {selectedVideo && (
        <YouTubeModal
          isOpen={!!selectedVideo}
          videoUrl={selectedVideo.url}
          videoTitle={selectedVideo.title}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </section>
  );
};
