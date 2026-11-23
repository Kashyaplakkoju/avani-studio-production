import React from 'react';
import { Camera, Sparkles, Box, Glasses, Layers, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ServicesBento({ onSelectPillar }) {
  const pillars = [
    {
      id: 'visual-production',
      title: 'Visual Production',
      badge: 'CINEMATOGRAPHY & DIRECTION',
      icon: Camera,
      tagline: 'Crafting world-class imagery with cinema-grade narrative discipline.',
      description: 'Full-spectrum commercial and film production equipped with RED and ARRI sensor workflows, anamorphic prime lenses, precision lighting design, and licensed aerial cinematography.',
      capabilities: [
        'Commercials & Brand Films',
        'Narrative Cinematography',
        'Corporate & Industrial Documentaries',
        'High-Speed & Macro Filming',
        'Drone & Aerial Capture'
      ],
      deliverables: '8K / 4K ProRes 4444 XQ, RAW Cinema Master',
      gradient: 'from-amber-500/15 via-orange-500/5 to-transparent',
      borderColor: 'hover:border-amber-500/60',
      iconColor: 'text-amber-600 dark:text-amber-400',
      colSpan: 'md:col-span-2 lg:col-span-2',
    },
    {
      id: 'post-production-vfx',
      title: 'Post-Production & VFX',
      badge: 'FINISHING & SOUND',
      icon: Sparkles,
      tagline: 'Invisible effects, calibrated color science, and cinematic audio engineering.',
      description: 'End-to-end post pipeline operating in ACES color management. Comprehensive CGI compositing, clean plate paint, matte painting, Davinci Resolve master color grading, and 7.1 Dolby Atmos soundscapes.',
      capabilities: [
        'CGI Compositing & Cleanup',
        'Davinci Resolve Master Color Grading',
        'Matte Painting & Set Extensions',
        'Sound Design & Foley Engineering',
        'Motion Graphics & Title Sequences'
      ],
      deliverables: 'ACES DCI-P3 / Rec.709 & Dolby Atmos',
      gradient: 'from-rose-500/15 via-purple-500/5 to-transparent',
      borderColor: 'hover:border-rose-500/60',
      iconColor: 'text-rose-600 dark:text-rose-400',
      colSpan: 'md:col-span-2 lg:col-span-1',
    },
    {
      id: '3d-cgi',
      title: '3D & Real-Time CGI',
      badge: 'PHOTOREAL & INTERACTIVE',
      icon: Box,
      tagline: 'Hyper-detailed 3D assets, physical simulation, and interactive configurators.',
      description: 'Architectural and product visualization modeled down to the sub-millimeter. We generate photorealistic product CGI, fluid/cloth simulations, and real-time 3D assets ready for game engines and web viewports.',
      capabilities: [
        'Photorealistic Product Renders',
        'Architectural & Spatial Walkthroughs',
        'Hard-Surface & Industrial Modeling',
        'Rigging, Character & Object Animation',
        'Real-Time WebGL & Engine Assets'
      ],
      deliverables: 'GLTF / USDZ / High-Res EXR Renders',
      gradient: 'from-indigo-500/15 via-blue-500/5 to-transparent',
      borderColor: 'hover:border-indigo-500/60',
      iconColor: 'text-indigo-600 dark:text-indigo-400',
      colSpan: 'md:col-span-2 lg:col-span-1',
    },
    {
      id: 'immersive-xr',
      title: 'Immersive Experiences (XR)',
      badge: 'SPATIAL COMPUTING & VIRTUAL PROD',
      icon: Glasses,
      tagline: 'Extending your brand into interactive virtual, augmented, and mixed reality.',
      description: 'Pioneering spatial experiences for Meta Quest, Apple Vision Pro, WebXR, and virtual production LED volumes. We merge interactive software mechanics with cinematic visual quality.',
      capabilities: [
        'Augmented Reality (AR) Commercial Filters',
        'Virtual Reality (VR) Training & Simulation',
        'Mixed Reality (MR) Spatial Apps',
        'In-Camera VFX & Virtual Production Support',
        'Interactive Browser 3D Showcases'
      ],
      deliverables: 'Standalone Apps, WebXR & Live LED Ingest',
      gradient: 'from-amber-500/15 via-emerald-500/5 to-transparent',
      borderColor: 'hover:border-amber-500/60',
      iconColor: 'text-amber-600 dark:text-amber-400',
      colSpan: 'md:col-span-2 lg:col-span-2',
    },
  ];

  return (
    <section id="services" className="relative py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#f8f9fc] dark:bg-[#070709] border-t border-zinc-200 dark:border-white/5 transition-colors duration-500">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3/4 h-96 bg-amber-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-zinc-200 dark:border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-mono text-amber-700 dark:text-amber-400 uppercase tracking-widest mb-3 shadow-sm font-bold">
              <Layers className="w-3.5 h-3.5" />
              <span>Full-Stack Studio Capabilities</span>
            </div>
            <h2 className="font-syne font-bold text-3xl sm:text-5xl md:text-6xl text-zinc-950 dark:text-white tracking-tight">
              Our Four Disciplines <span className="text-zinc-500 font-normal">of Craft</span>
            </h2>
          </div>
          <p className="max-w-md text-zinc-700 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
            Every production at Avani is executed through specialized, interconnected pipelines—eliminating handoff friction between camera shoots, VFX, 3D CGI, and real-time interactive builds.
          </p>
        </div>

        {/* Gapless Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr [grid-auto-flow:dense]">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className={`group relative rounded-3xl p-5 sm:p-7 md:p-9 bg-white dark:bg-[#101016]/90 flex flex-col justify-between overflow-hidden border border-zinc-200 dark:border-white/10 shadow-lg shadow-zinc-200/50 dark:shadow-black/70 ${pillar.borderColor} transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 ${pillar.colSpan}`}
              >
                {/* Subtle top corner gradient highlight */}
                <div className={`absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl ${pillar.gradient} rounded-full blur-3xl pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-700`} />

                <div>
                  {/* Top Bar with Icon & Badge */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                      <Icon className={`w-7 h-7 ${pillar.iconColor}`} />
                    </div>
                    <span className="text-[11px] font-mono tracking-widest uppercase px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-zinc-300 font-semibold">
                      {pillar.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="font-syne font-bold text-2xl sm:text-3xl text-zinc-950 dark:text-white mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm font-medium text-amber-700 dark:text-amber-400 mb-4 font-mono font-semibold">
                    {pillar.tagline}
                  </p>
                  <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-6 font-normal">
                    {pillar.description}
                  </p>

                  {/* Capabilities List */}
                  <div className="space-y-2 mb-8">
                    <span className="text-[11px] uppercase tracking-wider font-mono text-zinc-500 dark:text-zinc-400 block mb-1 font-bold">
                      Key Competencies:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {pillar.capabilities.map((cap, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-zinc-800 dark:text-zinc-200 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer with Deliverables & Scope Anchor */}
                <div className="pt-6 border-t border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 dark:text-zinc-400 block font-semibold">
                      Standard Pipeline Deliverable:
                    </span>
                    <span className="text-xs text-zinc-950 dark:text-zinc-100 font-mono font-bold">
                      {pillar.deliverables}
                    </span>
                  </div>

                  <a
                    href="#estimator"
                    onClick={() => onSelectPillar && onSelectPillar(pillar.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 group/btn transition-colors cursor-pointer"
                  >
                    <span>Configure Scope</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
