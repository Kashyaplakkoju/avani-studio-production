import React, { useState } from 'react';
import { Play, Sparkles, Film, Disc, ExternalLink, CheckCircle2 } from 'lucide-react';
import YouTubeIcon from './YouTubeIcon';

export default function ShowreelCinema({ isOpen, onClose }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeReelIndex, setActiveReelIndex] = useState(0);

  const reels = [
    {
      id: '0qUkg3Lihjk',
      title: 'Avani Studio Official Showcase',
      date: '22 November 2026',
      category: 'LATEST PRODUCTION',
      runtime: '02:20',
      resolution: '4K CINEMA',
      description: 'Official studio showcase highlighting dynamic cinematography, precision camera movements, and cinematic storytelling.',
      thumbnail: '/videos/0qUkg3Lihjk.jpg',
      accentColor: 'text-amber-400',
      badgeColor: 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/30',
    },
    {
      id: 'IQr4SRikEnY',
      title: 'Extended Production Showcase',
      date: '20 November 2026',
      category: 'FEATURE REEL',
      runtime: '13:41',
      resolution: '4K DCI',
      description: 'Extended full-length production narrative showcasing complete event and feature cinematography coverage.',
      thumbnail: '/videos/IQr4SRikEnY.jpg',
      accentColor: 'text-rose-400',
      badgeColor: 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-500/30',
    },
    {
      id: 'w9BizzPEi1g',
      title: 'Commercial & Narrative Showcase',
      date: '30 October 2026',
      category: 'COMMERCIAL REEL',
      runtime: '01:37',
      resolution: '8K MASTER',
      description: 'High-energy commercial edit with rhythmic pacing, atmospheric visual identity, and stylized grading.',
      thumbnail: '/videos/w9BizzPEi1g.jpg',
      accentColor: 'text-orange-400',
      badgeColor: 'bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/30',
    },
    {
      id: 'i2ivXD3jJ0s',
      title: 'Flagship Studio Production',
      date: '15 August 2026',
      category: 'FLAGSHIP PREMIERE',
      runtime: '06:37',
      resolution: '4K THEATRICAL',
      description: 'Theatrical studio production highlighting cultural depth, anamorphic lighting setups, and calibrated post-production.',
      thumbnail: '/videos/i2ivXD3jJ0s.jpg',
      accentColor: 'text-emerald-400',
      badgeColor: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    }
  ];

  const currentReel = reels[activeReelIndex];

  const handleSelectReel = (idx) => {
    setActiveReelIndex(idx);
    setIsPlaying(true);
  };

  return (
    <section id="showreel" className="relative py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#f8f9fc] dark:bg-[#070709] border-t border-zinc-200 dark:border-white/5 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-mono text-amber-700 dark:text-amber-400 uppercase tracking-widest mb-3 shadow-sm font-bold">
              <Film className="w-3.5 h-3.5" />
              <span>Official Studio Portfolio</span>
            </div>
            <h2 className="font-syne font-bold text-3xl sm:text-5xl md:text-6xl text-zinc-950 dark:text-white tracking-tight">
              Selected Works <span className="text-zinc-500 font-normal">& Showreels</span>
            </h2>
          </div>

          {/* Official YouTube Channel CTA Badge */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.youtube.com/@AvaniStudioProduction"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-medium text-xs shadow-md shadow-red-900/20 transition-all hover:scale-105 cursor-pointer"
            >
              <YouTubeIcon className="w-4 h-4 fill-white" />
              <span>@AvaniStudioProduction</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </div>
        </div>

        {/* The Cinematic Player Rig */}
        <div className="bg-white dark:bg-[#101016]/90 rounded-3xl p-4 sm:p-6 md:p-8 border border-zinc-200 dark:border-white/10 relative overflow-hidden shadow-xl shadow-zinc-200/50 dark:shadow-black/70">
          
          {/* Reel Category Selector Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-4 scrollbar-none border-b border-zinc-200 dark:border-white/5">
            {reels.map((reel, idx) => (
              <button
                key={reel.id}
                onClick={() => handleSelectReel(idx)}
                className={`px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  activeReelIndex === idx
                    ? 'bg-amber-500 text-black shadow-md font-bold'
                    : 'text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-transparent font-medium'
                }`}
              >
                <Disc className={`w-3.5 h-3.5 ${activeReelIndex === idx ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
                <span>{reel.category}</span>
                <span className="text-[10px] opacity-75">({reel.runtime})</span>
              </button>
            ))}
          </div>

          {/* Player Container (16:9 Video Aspect) */}
          <div className="w-full relative rounded-2xl overflow-hidden shadow-2xl bg-black aspect-video border border-zinc-300 dark:border-white/10">
            {isPlaying ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${currentReel.id}?autoplay=1&rel=0&modestbranding=1`}
                title={currentReel.title}
                className="w-full h-full border-0 rounded-2xl"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              /* High-Res Video Poster with Play Trigger */
              <div 
                className="relative w-full h-full cursor-pointer group"
                onClick={() => setIsPlaying(true)}
              >
                <img 
                  src={currentReel.thumbnail} 
                  alt={currentReel.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30" />

                {/* Center Play Button */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600/90 group-hover:bg-red-600 border-2 border-white/80 group-hover:border-white flex items-center justify-center mb-4 transition-all duration-300 shadow-2xl shadow-red-600/50 group-hover:scale-110">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white text-white ml-1" />
                  </div>

                  <span className={`text-xs font-mono uppercase tracking-widest block mb-1.5 font-bold ${currentReel.accentColor}`}>
                    {currentReel.category} &bull; {currentReel.resolution}
                  </span>
                  <h3 className="font-syne font-bold text-xl sm:text-3xl text-white mb-2 max-w-2xl leading-tight drop-shadow-md">
                    {currentReel.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 max-w-lg mx-auto font-light line-clamp-2">
                    {currentReel.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-300 bg-black/60 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
                    <span>Click anywhere to stream video</span> &bull; <span>{currentReel.runtime}</span>
                  </span>
                </div>

                {/* Live Badge in top left */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                  <span className="text-[10px] sm:text-xs font-mono tracking-wider text-white bg-black/75 px-3 py-1 rounded-full backdrop-blur-md border border-white/10 font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    <span>OFFICIAL WORK</span> &bull; <span>{currentReel.date}</span>
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Video Switcher Thumbnails Grid */}
          <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-white/5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-bold">
                More Public Productions ({reels.length})
              </span>
              <a
                href="https://www.youtube.com/@AvaniStudioProduction"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-red-600 dark:text-red-400 hover:underline flex items-center gap-1 font-semibold"
              >
                <span>View Channel On YouTube</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {reels.map((reel, idx) => (
                <button
                  key={reel.id}
                  onClick={() => handleSelectReel(idx)}
                  className={`text-left rounded-xl overflow-hidden p-2 border transition-all duration-300 cursor-pointer group ${
                    activeReelIndex === idx
                      ? 'bg-amber-500/10 border-amber-500/50 shadow-md ring-1 ring-amber-500/30'
                      : 'bg-zinc-50 dark:bg-white/5 border-zinc-200 dark:border-white/10 hover:border-amber-500/40'
                  }`}
                >
                  <div className="relative aspect-video rounded-lg overflow-hidden mb-2 bg-black">
                    <img 
                      src={reel.thumbnail} 
                      alt={reel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-7 h-7 rounded-full bg-black/60 group-hover:bg-red-600 flex items-center justify-center transition-colors">
                        <Play className="w-3.5 h-3.5 fill-white text-white ml-0.5" />
                      </div>
                    </div>
                    <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                      {reel.runtime}
                    </span>
                  </div>
                  <h4 className="text-xs font-semibold text-zinc-900 dark:text-white truncate">
                    {reel.title}
                  </h4>
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 mt-1">
                    <span>{reel.category}</span>
                    <span>{reel.date.split(' ')[2] || '2026'}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Reel Metadata Footer */}
          <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-zinc-600 dark:text-zinc-400">
            <div className="flex items-center gap-3">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified Public Release
              </span>
              <span>&bull;</span>
              <span>Audio: 48kHz Stereo / 7.1 Master</span>
            </div>
            <a
              href="#estimator"
              className="text-amber-700 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 font-bold cursor-pointer"
            >
              Request Custom Showreel for Your Project &rarr;
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
