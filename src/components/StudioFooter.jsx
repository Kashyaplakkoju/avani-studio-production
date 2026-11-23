import React from 'react';
import { ArrowUp, Mail, Phone, MapPin, Sparkles, ExternalLink } from 'lucide-react';
import YouTubeIcon from './YouTubeIcon';

export default function StudioFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-zinc-100 dark:bg-[#050507] text-zinc-900 dark:text-white pt-20 pb-12 px-4 sm:px-6 md:px-12 border-t border-zinc-200 dark:border-white/10 overflow-hidden transition-colors duration-500">
      
      {/* Background Solar Aperture Ambient Wash */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[350px] bg-gradient-to-t from-amber-500/10 via-orange-500/5 to-transparent blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Top Tier: Huge Brand Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-zinc-200 dark:border-white/10">
          <div>
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-12 h-12 rounded-2xl overflow-hidden p-1 bg-gradient-to-tr from-rose-700 via-rose-600 to-amber-500 shadow-md shadow-rose-950/20 shrink-0">
                <img 
                  src="/logo-emblem.svg" 
                  alt="Avani Studio Logo" 
                  className="w-full h-full object-contain rounded-xl bg-white dark:bg-zinc-950 p-0.5" 
                />
              </div>
              <div>
                <span className="font-syne font-bold text-2xl tracking-tight text-zinc-950 dark:text-white block">
                  AVANI STUDIO PRODUCTION
                </span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 dark:text-zinc-400">
                  Visual Production &bull; Invisible VFX &bull; Spatial XR
                </span>
              </div>
            </div>
            <p className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-gradient-amber max-w-2xl leading-tight">
              Visual Stories. <span className="font-playfair italic font-normal text-amber-600 dark:text-amber-400">Immersive Realities.</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
            <a
              href="https://www.youtube.com/@AvaniStudioProduction"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-red-600/15 hover:bg-red-600/25 text-red-600 dark:text-red-400 border border-red-500/30 font-mono text-xs font-bold transition-all hover:scale-105 shadow-sm"
            >
              <YouTubeIcon className="w-4 h-4 fill-current" />
              <span>@AvaniStudioProduction</span>
            </a>

            <a
              href="mailto:avanisp09@gmail.com"
              className="flex items-center gap-3 px-5 py-3.5 rounded-full bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 dark:text-amber-400 border border-amber-500/30 font-mono text-xs font-bold transition-all hover:scale-105 shadow-sm"
            >
              <Mail className="w-4 h-4" />
              <span>avanisp09@gmail.com</span>
            </a>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 p-3.5 rounded-full bg-white dark:bg-white/5 hover:bg-zinc-50 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-white/10 text-xs font-mono transition-colors cursor-pointer shadow-sm"
              title="Return to top"
            >
              <ArrowUp className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span className="hidden sm:inline">Back to Top</span>
            </button>
          </div>
        </div>

        {/* Middle Tier: Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-16 border-b border-zinc-200 dark:border-white/10 text-xs font-mono text-zinc-600 dark:text-zinc-400">
          
          {/* Col 1: Disciplines */}
          <div className="space-y-3">
            <span className="text-zinc-950 dark:text-white font-bold tracking-wider uppercase font-sans text-sm block">
              Disciplines
            </span>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Visual Production & Cinematography</a></li>
              <li><a href="#services" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Post-Production & Invisible VFX</a></li>
              <li><a href="#services" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Photorealistic 3D & CGI Assets</a></li>
              <li><a href="#services" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Spatial Computing & Real-Time XR</a></li>
              <li><a href="#services" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">In-Camera VFX & Virtual Production</a></li>
            </ul>
          </div>

          {/* Col 2: Interactive Tools */}
          <div className="space-y-3">
            <span className="text-zinc-950 dark:text-white font-bold tracking-wider uppercase font-sans text-sm block">
              Interactive Tools
            </span>
            <ul className="space-y-2">
              <li><a href="#interactive-lab" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Before / After Color Grading Slider</a></li>
              <li><a href="#interactive-lab" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Real-Time Three.js 3D Inspector</a></li>
              <li><a href="#showreel" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">4K Cinematic Showreel Theater</a></li>
              <li><a href="#estimator" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Project Scope & Pipeline Estimator</a></li>
            </ul>
          </div>

          {/* Col 3: Presence Hubs */}
          <div className="space-y-3">
            <span className="text-zinc-950 dark:text-white font-bold tracking-wider uppercase font-sans text-sm block">
              Studio Network
            </span>
            <ul className="space-y-2">
              <li><span className="text-zinc-950 dark:text-white font-semibold">Head Office:</span> Mumbai, Maharashtra</li>
              <li><span className="text-zinc-950 dark:text-white font-semibold">Tech & XR Lab:</span> Visakhapatnam, AP</li>
              <li><span className="text-zinc-950 dark:text-white font-semibold">CGI & Render Farm:</span> Dhanbad, JH</li>
              <li className="pt-2 text-zinc-500">Pan-India & Global Digital Delivery</li>
            </ul>
          </div>

          {/* Col 4: Verified Hotlines */}
          <div className="space-y-3">
            <span className="text-zinc-950 dark:text-white font-bold tracking-wider uppercase font-sans text-sm block">
              Production Hotlines
            </span>
            <ul className="space-y-2">
              <li>
                <span className="text-zinc-500 block">Executive / WhatsApp:</span>
                <a href="tel:+918332910963" className="text-amber-700 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 font-bold">+91 83329 10963</a>
              </li>
              <li>
                <span className="text-zinc-500 block">Tech Lab Line:</span>
                <a href="tel:+919346814960" className="text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white font-semibold">+91 93468 14960</a>
              </li>
              <li>
                <span className="text-zinc-500 block">Pipeline Studio:</span>
                <a href="tel:+917004489652" className="text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white font-semibold">+91 70044 89652</a>
              </li>
              <li className="pt-2">
                <span className="text-zinc-500 block">Official YouTube:</span>
                <a 
                  href="https://www.youtube.com/@AvaniStudioProduction" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-red-600 dark:text-red-400 hover:underline font-bold flex items-center gap-1"
                >
                  <YouTubeIcon className="w-3.5 h-3.5 fill-current" />
                  <span>@AvaniStudioProduction</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Tier: Copyright & Meta */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-400">
          <p>
            &copy; {new Date().getFullYear()} Avani Studio Production. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>Mumbai &bull; Visakhapatnam &bull; Dhanbad</span>
            <span>&bull;</span>
            <span className="text-zinc-500">Engineered with Three.js & React</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
