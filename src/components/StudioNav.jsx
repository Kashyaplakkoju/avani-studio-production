import React, { useState, useEffect } from 'react';
import { Play, Sparkles, MapPin, Menu, X, ArrowUpRight, PhoneCall, Sun, Moon } from 'lucide-react';
import YouTubeIcon from './YouTubeIcon';

export default function StudioNav({ onOpenShowreel, theme = 'light', toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Interactive Lab', href: '#interactive-lab' },
    { name: 'Showreel', href: '#showreel' },
    { name: 'Locations', href: '#locations' },
    { name: 'Project Scope', href: '#estimator' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:py-5 transition-all duration-300">
      <nav 
        className={`max-w-7xl mx-auto rounded-full transition-all duration-500 px-4 sm:px-6 md:px-7 py-2.5 sm:py-3 md:py-3.5 flex items-center justify-between gap-3 md:gap-6 ${
          scrolled 
            ? 'bg-white/85 dark:bg-[#0a0a0f]/85 backdrop-blur-xl border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-zinc-900/5 dark:shadow-black/80' 
            : 'bg-white/60 dark:bg-[#0e0e14]/50 backdrop-blur-md border border-zinc-200/50 dark:border-white/5'
        }`}
      >
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-3 group shrink-0 whitespace-nowrap">
          <div className="relative w-10 h-10 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-rose-700 via-rose-600 to-amber-500 transition-transform duration-500 group-hover:scale-105 shadow-md shadow-rose-900/20 shrink-0">
            <img 
              src="/logo-emblem.svg" 
              alt="Avani Studio Logo" 
              className="w-full h-full object-contain rounded-full bg-white dark:bg-zinc-950 p-0.5"
            />
          </div>
          <div className="shrink-0 whitespace-nowrap">
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="font-syne font-bold text-lg md:text-xl tracking-tight text-zinc-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors whitespace-nowrap">
                AVANI
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] uppercase font-mono tracking-widest bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20 rounded-full font-semibold whitespace-nowrap">
                STUDIO
              </span>
            </div>
            <p className="text-[10px] md:text-[11px] tracking-widest uppercase text-zinc-500 dark:text-zinc-400 font-medium -mt-0.5 whitespace-nowrap">
              Visual Stories &bull; XR
            </p>
          </div>
        </a>

        {/* Center Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2 shrink-0 whitespace-nowrap">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3 xl:px-3.5 py-1.5 text-xs xl:text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5 rounded-full transition-all duration-200 whitespace-nowrap shrink-0"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 whitespace-nowrap">
          {/* Multi-city status badge (hidden on small screens) */}
          <div className="hidden xl:flex items-center gap-2 px-3 py-1 bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/5 rounded-full text-[11px] text-zinc-600 dark:text-zinc-300 font-mono whitespace-nowrap shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
            <span className="whitespace-nowrap">MUMBAI &bull; VIZAG &bull; DHANBAD</span>
          </div>

          {/* Theme Toggle (Light / Dark) */}
          <button
            onClick={toggleTheme}
            className="p-2 sm:px-3 sm:py-1.5 rounded-full text-xs font-mono flex items-center gap-1.5 bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/10 transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="hidden sm:inline text-[11px] whitespace-nowrap">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-zinc-700 shrink-0" />
                <span className="hidden sm:inline text-[11px] whitespace-nowrap">Dark</span>
              </>
            )}
          </button>

          {/* Official YouTube Channel */}
          <a
            href="https://www.youtube.com/@AvaniStudioProduction"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 sm:px-3 sm:py-1.5 rounded-full text-xs font-mono flex items-center gap-1.5 bg-red-600/10 hover:bg-red-600/20 text-red-600 dark:text-red-400 border border-red-500/20 transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0"
            title="Official YouTube Channel @AvaniStudioProduction"
            aria-label="Official YouTube Channel"
          >
            <YouTubeIcon className="w-4 h-4 fill-current shrink-0" />
            <span className="hidden xl:inline text-[11px] font-semibold whitespace-nowrap">YouTube</span>
          </a>

          {/* Showreel Button (Visible from sm and up) */}
          <button
            onClick={onOpenShowreel}
            aria-label="Play 4K Showreel"
            className="hidden sm:flex items-center gap-2 px-3 sm:px-4 py-1.5 md:py-2 rounded-full text-xs font-semibold bg-zinc-100 dark:bg-zinc-900/90 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-amber-700 dark:text-amber-400 border border-amber-500/30 hover:border-amber-500/60 shadow-sm transition-all duration-300 group cursor-pointer whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5 fill-amber-600 dark:fill-amber-400 group-hover:scale-110 transition-transform shrink-0" />
            <span className="whitespace-nowrap">Play Showreel</span>
          </button>

          {/* Start Project CTA (Visible from md and up) */}
          <a
            href="#estimator"
            className="hidden md:flex items-center gap-1.5 px-4 md:px-5 py-1.5 md:py-2 rounded-full text-xs font-bold bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-black shadow-md shadow-orange-500/20 transition-all duration-300 hover:scale-[1.02] cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="whitespace-nowrap">Start Project</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-zinc-100 dark:bg-white/5 shrink-0"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 max-w-7xl mx-auto p-5 rounded-3xl bg-white/95 dark:bg-[#0d0d14]/95 backdrop-blur-2xl border border-zinc-200 dark:border-white/10 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:text-amber-500 hover:bg-zinc-100 dark:hover:bg-white/5 rounded-xl transition-all"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3 border-t border-zinc-200 dark:border-white/10 flex flex-col gap-2 mt-2">
              <div className="flex items-center justify-between px-4 py-1 text-xs font-mono text-zinc-500">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Active: Mumbai &bull; Vizag &bull; Dhanbad</span>
                </span>
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-zinc-300"
                >
                  {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
                </button>
              </div>
              <a
                href="#estimator"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-black font-bold text-xs shadow-md"
              >
                <span>Start Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@AvaniStudioProduction"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-600/10 text-red-600 dark:text-red-400 border border-red-500/20 text-xs font-semibold cursor-pointer"
              >
                <YouTubeIcon className="w-4 h-4 fill-current" />
                <span>YouTube: @AvaniStudioProduction</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenShowreel();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 text-xs font-semibold cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-amber-500 dark:fill-amber-400" />
                Launch 4K Showreel
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
