import React, { useState, useMemo } from 'react';
import { Play, Film, Disc, ExternalLink, CheckCircle2, Clock, Calendar } from 'lucide-react';
import YouTubeIcon from './YouTubeIcon';

const CATEGORIES = [
  { id: 'all', label: 'All Works' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'events', label: 'Events & Cultural' },
  { id: 'tech', label: 'Tech & Motion' },
];

const REELS = [
  {
    id: 'BGFoF1umojE',
    title: 'Luxury Jewelry Commercial Showcase',
    date: '30 Nov 2026',
    categoryKey: 'commercial',
    category: 'COMMERCIAL FILM',
    runtime: '01:20',
    resolution: 'ANAMORPHIC 4K',
    description:
      'Anamorphic widescreen commercial frame graded with warm studio lighting, crisp product focus, and refined filmic contrast.',
    thumbnail: '/videos/BGFoF1umojE.jpg',
    accentColor: 'text-amber-400',
  },
  {
    id: '0qUkg3Lihjk',
    title: 'Convocation Stage & Event Highlights',
    date: '22 Nov 2026',
    categoryKey: 'events',
    category: 'EVENT COVERAGE',
    runtime: '02:20',
    resolution: '4K MULTI-CAM',
    description:
      'Live university convocation stage production capturing dynamic crowd reactions, multi-angle coverage, and celebratory highlights.',
    thumbnail: '/videos/0qUkg3Lihjk.jpg',
    accentColor: 'text-emerald-400',
  },
  {
    id: 'IQr4SRikEnY',
    title: 'Traditional Ceremony & Cultural Feature',
    date: '20 Nov 2026',
    categoryKey: 'events',
    category: 'CEREMONIAL FILM',
    runtime: '13:41',
    resolution: 'FULL FEATURE',
    description:
      'Extended full-length ceremonial documentation preserving authentic rituals, warm ambient tone, and continuous storytelling.',
    thumbnail: '/videos/IQr4SRikEnY.jpg',
    accentColor: 'text-rose-400',
  },
  {
    id: 'w9BizzPEi1g',
    title: 'Studio Workstation & Gear Reel',
    date: '30 Oct 2026',
    categoryKey: 'tech',
    category: 'PRODUCT & TECH',
    runtime: '01:37',
    resolution: 'STUDIO REEL',
    description:
      'Hands-on hardware showcase and desk setup walkthrough highlighting display optics, peripherals, and editing rig workflow.',
    thumbnail: '/videos/w9BizzPEi1g.jpg',
    accentColor: 'text-orange-400',
  },
  {
    id: 'i2ivXD3jJ0s',
    title: 'Project Orion — Motion HUD & Tech Showcase',
    date: '15 Aug 2026',
    categoryKey: 'tech',
    category: 'MOTION & VFX',
    runtime: '06:37',
    resolution: 'MOTION HUD',
    description:
      'Custom motion-graphics UI breakdown, animated spec overlays, and sleek dark-mode component showcase for Project Orion.',
    thumbnail: '/videos/i2ivXD3jJ0s.jpg',
    accentColor: 'text-cyan-400',
  },
];

export default function ShowreelCinema() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeReelId, setActiveReelId] = useState(REELS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);

  const filteredReels = useMemo(() => {
    if (activeCategory === 'all') return REELS;
    return REELS.filter((reel) => reel.categoryKey === activeCategory);
  }, [activeCategory]);

  const currentReel = useMemo(() => {
    return (
      filteredReels.find((r) => r.id === activeReelId) ||
      filteredReels[0] ||
      REELS[0]
    );
  }, [filteredReels, activeReelId]);

  const currentIndex = filteredReels.findIndex((r) => r.id === currentReel.id) + 1;

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId);
    const matching =
      categoryId === 'all'
        ? REELS
        : REELS.filter((r) => r.categoryKey === categoryId);
    if (matching.length > 0 && !matching.some((r) => r.id === activeReelId)) {
      setActiveReelId(matching[0].id);
      setIsPlaying(false);
    }
  };

  const handleSelectReel = (reelId) => {
    setActiveReelId(reelId);
    setIsPlaying(true);
  };

  const getCategoryCount = (catId) =>
    catId === 'all'
      ? REELS.length
      : REELS.filter((r) => r.categoryKey === catId).length;

  return (
    <section
      id="showreel"
      className="relative py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#f8f9fc] dark:bg-[#070709] border-t border-zinc-200 dark:border-white/5 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-mono text-amber-700 dark:text-amber-400 uppercase tracking-widest mb-3 shadow-sm font-bold">
              <Film className="w-3.5 h-3.5" />
              <span>Official Studio Portfolio</span>
            </div>
            <h2 className="font-syne font-bold text-3xl sm:text-5xl md:text-6xl text-zinc-950 dark:text-white tracking-tight">
              Selected Works <span className="text-zinc-500 font-normal">& Showreels</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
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
          {/* Category Filter & Queue Counter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-zinc-200 dark:border-white/5">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-mono whitespace-nowrap transition-all duration-300 flex items-center gap-1.5 sm:gap-2 cursor-pointer shrink-0 ${
                      isActive
                        ? 'bg-amber-500 text-black shadow-md font-bold'
                        : 'text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 font-medium'
                    }`}
                  >
                    <Disc
                      className={`w-3.5 h-3.5 ${isActive ? 'animate-spin' : ''}`}
                      style={{ animationDuration: '6s' }}
                    />
                    <span>{cat.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                        isActive
                          ? 'bg-black/15 text-black'
                          : 'bg-zinc-200 dark:bg-white/10 text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      {getCategoryCount(cat.id)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span>
                REEL {String(currentIndex).padStart(2, '0')} / {String(filteredReels.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Theater Split Layout: Active Player Stage + Organized Playlist */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Stage: Active Video Player + Current Film Metadata */}
            <div className="lg:col-span-8 flex flex-col">
              <div className="w-full relative rounded-2xl overflow-hidden shadow-2xl bg-black aspect-video border border-zinc-300 dark:border-white/10">
                {isPlaying ? (
                  <iframe
                    key={currentReel.id}
                    src={`https://www.youtube-nocookie.com/embed/${currentReel.id}?autoplay=1&rel=0&modestbranding=1`}
                    title={currentReel.title}
                    className="w-full h-full border-0 rounded-2xl"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <div
                    className="relative w-full h-full cursor-pointer group"
                    onClick={() => setIsPlaying(true)}
                  >
                    <img
                      src={currentReel.thumbnail}
                      alt={currentReel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                    />

                    {/* Subtle Cinematic Vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/25 sm:from-black/90 sm:via-black/35 sm:to-black/25" />

                    {/* Top Left Live Pill */}
                    <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 flex items-center gap-2">
                      <span className="text-[10px] sm:text-xs font-mono tracking-wider text-white bg-black/75 px-2.5 sm:px-3 py-1 rounded-full backdrop-blur-md border border-white/10 font-bold flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        <span>OFFICIAL WORK</span>
                        <span className="hidden sm:inline">&bull; {currentReel.date}</span>
                      </span>
                    </div>

                    {/* Mobile Bottom-Right Runtime Badge (desktop shows it inside centered pill) */}
                    <span className="sm:hidden absolute bottom-3 right-3 z-20 px-2.5 py-0.5 rounded-full bg-black/80 text-[10px] font-mono text-white font-bold border border-white/10 backdrop-blur-md">
                      {currentReel.runtime}
                    </span>

                    {/* Center Play Trigger & Desktop Overlay Metadata */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 text-center z-10">
                      <div className="w-14 h-14 sm:w-20 sm:h-20 shrink-0 rounded-full bg-red-600/90 group-hover:bg-red-600 border-2 border-white/80 group-hover:border-white flex items-center justify-center sm:mb-4 transition-all duration-300 shadow-2xl shadow-red-600/50 group-hover:scale-110">
                        <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-white text-white ml-0.5 sm:ml-1" />
                      </div>

                      <div className="hidden sm:block">
                        <span className={`text-xs font-mono uppercase tracking-widest block mb-1 font-bold ${currentReel.accentColor}`}>
                          {currentReel.category} &bull; {currentReel.resolution}
                        </span>
                        <h3 className="font-syne font-bold text-2xl md:text-3xl text-white mb-2 max-w-xl leading-tight drop-shadow-md">
                          {currentReel.title}
                        </h3>
                        <p className="text-xs md:text-sm text-zinc-200 max-w-lg mx-auto font-light line-clamp-2">
                          {currentReel.description}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-200 bg-black/65 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
                          <span>Click to stream video</span> &bull; <span>{currentReel.runtime}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Active Production Info Bar */}
              <div className="mt-4 p-4 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-1">
                    <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300 font-bold border border-amber-500/25">
                      {currentReel.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {currentReel.date}
                    </span>
                    <span>&bull;</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {currentReel.runtime}
                    </span>
                  </div>
                  <h4 className="font-syne font-bold text-base sm:text-lg text-zinc-950 dark:text-white leading-snug">
                    {currentReel.title}
                  </h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 line-clamp-2">
                    {currentReel.description}
                  </p>
                </div>

                <a
                  href={`https://youtu.be/${currentReel.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-white/10 text-xs font-mono font-semibold shrink-0 transition-colors"
                >
                  <YouTubeIcon className="w-3.5 h-3.5 fill-red-600 dark:fill-red-400" />
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </div>
            </div>

            {/* Right Sidebar: Organized Studio Queue */}
            <div className="lg:col-span-4 flex flex-col">
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-bold">
                  Studio Queue ({filteredReels.length})
                </span>
                <a
                  href="https://www.youtube.com/@AvaniStudioProduction"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-red-600 dark:text-red-400 hover:underline flex items-center gap-1 font-semibold"
                >
                  <span>Full Channel</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="flex flex-col gap-2.5">
                {filteredReels.map((reel, idx) => {
                  const isSelected = currentReel.id === reel.id;
                  return (
                    <button
                      key={reel.id}
                      onClick={() => handleSelectReel(reel.id)}
                      className={`w-full text-left rounded-2xl p-2.5 border transition-all duration-300 cursor-pointer group flex items-center gap-3 ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-500/60 shadow-md ring-1 ring-amber-500/25'
                          : 'bg-zinc-50 dark:bg-white/[0.03] border-zinc-200 dark:border-white/10 hover:border-amber-500/40 hover:bg-white dark:hover:bg-white/[0.06]'
                      }`}
                    >
                      {/* Thumbnail Box */}
                      <div className="relative w-28 sm:w-32 aspect-video rounded-xl overflow-hidden bg-black shrink-0 border border-black/10 dark:border-white/10">
                        <img
                          src={reel.thumbnail}
                          alt={reel.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div
                          className={`absolute inset-0 flex items-center justify-center transition-colors ${
                            isSelected
                              ? 'bg-black/25'
                              : 'bg-black/35 group-hover:bg-black/15'
                          }`}
                        >
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                              isSelected
                                ? 'bg-amber-500 text-black'
                                : 'bg-black/65 group-hover:bg-red-600 text-white'
                            }`}
                          >
                            <Play className="w-3 h-3 fill-current ml-0.5" />
                          </div>
                        </div>
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-mono text-white font-semibold">
                          {reel.runtime}
                        </span>
                      </div>

                      {/* Metadata Column */}
                      <div className="min-w-0 flex-1 py-0.5">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span
                            className={`text-[10px] font-mono uppercase tracking-wider font-bold truncate ${
                              isSelected
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-zinc-500 dark:text-zinc-400'
                            }`}
                          >
                            {reel.category}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-400 shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-syne font-bold text-zinc-900 dark:text-white line-clamp-2 leading-snug">
                          {reel.title}
                        </h4>
                        <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
                          <span>{reel.date}</span>
                          {isSelected && isPlaying && (
                            <span className="text-amber-700 dark:text-amber-400 font-bold">
                              &bull; Playing
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Reel Metadata Footer */}
          <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-zinc-600 dark:text-zinc-400">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified Public &amp; Studio Portfolio ({REELS.length} Works)
              </span>
              <span className="hidden sm:inline">&bull;</span>
              <span>Streamed via YouTube HD</span>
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
