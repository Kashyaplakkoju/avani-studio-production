import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Calculator, MessageSquare, Mail, Sparkles, Check, ArrowRight, ShieldCheck } from 'lucide-react';

export default function ProjectEstimator() {
  const [selectedDiscipline, setSelectedDiscipline] = useState('film-commercial');
  const [selectedScale, setSelectedScale] = useState('tier-2');
  const [selectedTimeline, setSelectedTimeline] = useState('standard');
  const [selectedAddons, setSelectedAddons] = useState(['social-cuts', 'color-master']);

  const disciplines = [
    { id: 'film-commercial', name: 'Film & Commercials', desc: '8K Cinematography, Direction & Lighting' },
    { id: 'post-vfx', name: 'Post-Production & VFX', desc: 'CGI Compositing, ACES Grading, Sound' },
    { id: '3d-cgi', name: '3D CGI & Visualization', desc: 'Product Renders, Character & Environment' },
    { id: 'immersive-xr', name: 'Spatial Computing (XR)', desc: 'AR/VR Applications & Virtual Production' },
    { id: 'full-suite', name: 'Full-Spectrum Studio', desc: 'End-to-End Shoot to Spatial XR Delivery' },
  ];

  const scales = [
    { id: 'tier-1', label: 'Boutique / Social', desc: 'Single hero asset or digital campaign' },
    { id: 'tier-2', label: 'National Commercial', desc: 'High-production broadcast & multi-platform' },
    { id: 'tier-3', label: 'Flagship / Enterprise', desc: 'Comprehensive multi-asset spatial ecosystem' },
  ];

  const timelines = [
    { id: 'rush', label: 'Rush Sprint', duration: '1–2 Weeks' },
    { id: 'standard', label: 'Standard Production', duration: '3–5 Weeks' },
    { id: 'enterprise', label: 'Deep Pipeline', duration: '6–10 Weeks' },
  ];

  const addons = [
    { id: 'social-cuts', label: '9:16 Vertical & Reel Edits' },
    { id: 'color-master', label: 'DCI-P3 ACES Theatrical Grade' },
    { id: 'atmos-sound', label: '7.1 Dolby Atmos Sound Design' },
    { id: 'usdz-gltf', label: 'Interactive WebGL / USDZ 3D Files' },
  ];

  const toggleAddon = (addonId) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter((id) => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  const getDisciplineName = () => disciplines.find((d) => d.id === selectedDiscipline)?.name;
  const getScaleLabel = () => scales.find((s) => s.id === selectedScale)?.label;
  const getTimelineDuration = () => timelines.find((t) => t.id === selectedTimeline)?.duration;

  const generateInquiryText = () => {
    return encodeURIComponent(
      `Hello Avani Studio Productions,\n\nI would like to inquire about initiating a project with your team.\n\n` +
      `• Primary Discipline: ${getDisciplineName()}\n` +
      `• Project Scale: ${getScaleLabel()}\n` +
      `• Target Timeline: ${getTimelineDuration()}\n` +
      `• Specific Add-ons: ${selectedAddons.join(', ')}\n\n` +
      `Please let me know your earliest availability for a creative briefing call.`
    );
  };

  const handleLaunchWhatsApp = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f59e0b', '#ea580c', '#ffffff']
    });
    const url = `https://wa.me/918332910963?text=${generateInquiryText()}`;
    window.open(url, '_blank');
  };

  const handleLaunchEmail = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f59e0b', '#ea580c', '#ffffff']
    });
    const subject = encodeURIComponent(`Project Inquiry: ${getDisciplineName()} — ${getScaleLabel()}`);
    const body = generateInquiryText();
    window.location.href = `mailto:avanisp09@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="estimator" className="relative py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#f8f9fc] dark:bg-[#09090e] border-t border-zinc-200 dark:border-white/5 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-zinc-200 dark:border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-xs font-mono text-amber-700 dark:text-amber-400 uppercase tracking-widest mb-3 shadow-sm font-bold">
              <Calculator className="w-3.5 h-3.5" />
              <span>Project Scope & Pipeline Estimator</span>
            </div>
            <h2 className="font-syne font-bold text-3xl sm:text-5xl md:text-6xl text-zinc-950 dark:text-white tracking-tight">
              Scope Your <span className="text-gradient-amber">Production</span>
            </h2>
          </div>
          <p className="max-w-md text-zinc-700 dark:text-zinc-400 text-sm leading-relaxed font-normal">
            Select your discipline, format, and delivery horizons to generate an instant creative brief routed directly to our production desk.
          </p>
        </div>

        {/* The Interactive Estimator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Scope Selectors (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Discipline */}
            <div>
              <label className="text-xs uppercase tracking-wider font-mono text-zinc-700 dark:text-zinc-300 block mb-3 font-bold">
                1. Select Core Studio Discipline
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {disciplines.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedDiscipline(item.id)}
                    className={`p-4 rounded-2xl text-left transition-all duration-300 border cursor-pointer ${
                      selectedDiscipline === item.id
                        ? 'bg-amber-500/20 border-amber-500 text-zinc-950 dark:text-white shadow-md shadow-amber-500/10 font-bold'
                        : 'bg-white dark:bg-[#101016]/80 border-zinc-200 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/20 text-zinc-800 dark:text-zinc-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-syne font-bold text-sm text-zinc-950 dark:text-white">{item.name}</span>
                      {selectedDiscipline === item.id && <Check className="w-4 h-4 text-amber-600 dark:text-amber-400" />}
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 font-normal">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Production Scale */}
            <div>
              <label className="text-xs uppercase tracking-wider font-mono text-zinc-700 dark:text-zinc-300 block mb-3 font-bold">
                2. Select Scale & Distribution Tier
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {scales.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedScale(item.id)}
                    className={`p-4 rounded-2xl text-left transition-all duration-300 border cursor-pointer ${
                      selectedScale === item.id
                        ? 'bg-amber-500/20 border-amber-500 text-zinc-950 dark:text-white shadow-md shadow-amber-500/10 font-bold'
                        : 'bg-white dark:bg-[#101016]/80 border-zinc-200 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/20 text-zinc-800 dark:text-zinc-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-syne font-bold text-sm text-zinc-950 dark:text-white">{item.label}</span>
                      {selectedScale === item.id && <Check className="w-4 h-4 text-amber-600 dark:text-amber-400" />}
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 font-normal">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Timeline & Addons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-xs uppercase tracking-wider font-mono text-zinc-700 dark:text-zinc-300 block mb-3 font-bold">
                  3. Production Velocity
                </label>
                <div className="space-y-2">
                  {timelines.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedTimeline(item.id)}
                      className={`w-full p-3 rounded-xl text-left transition-all duration-300 border flex items-center justify-between cursor-pointer ${
                        selectedTimeline === item.id
                          ? 'bg-amber-500/20 border-amber-500 text-zinc-950 dark:text-white font-bold'
                          : 'bg-white dark:bg-[#101016]/80 border-zinc-200 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/20 text-zinc-800 dark:text-zinc-300'
                      }`}
                    >
                      <span className="text-xs font-semibold">{item.label}</span>
                      <span className="text-xs font-mono text-amber-700 dark:text-amber-400 font-bold">{item.duration}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider font-mono text-zinc-700 dark:text-zinc-300 block mb-3 font-bold">
                  4. Specialized Deliverables
                </label>
                <div className="space-y-2">
                  {addons.map((addon) => {
                    const isChecked = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`w-full p-3 rounded-xl text-left transition-all duration-300 border flex items-center justify-between cursor-pointer ${
                          isChecked
                            ? 'bg-amber-500/20 border-amber-500 text-zinc-950 dark:text-white font-bold'
                            : 'bg-white dark:bg-[#101016]/80 border-zinc-200 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/20 text-zinc-700 dark:text-zinc-400'
                        }`}
                      >
                        <span className="text-xs font-medium">{addon.label}</span>
                        <div className={`w-4 h-4 rounded border flex items-center justify-center ${isChecked ? 'bg-amber-500 border-amber-500' : 'border-zinc-400 dark:border-zinc-600'}`}>
                          {isChecked && <Check className="w-3 h-3 text-black stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Scope Summary (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white dark:bg-[#101016]/90 rounded-3xl p-7 md:p-9 border border-amber-500/50 sticky top-28 shadow-xl shadow-amber-500/10">
              
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="text-xs uppercase font-mono tracking-widest text-amber-700 dark:text-amber-400 font-bold">
                  Recommended Pipeline Architecture
                </span>
              </div>

              <div className="space-y-4 mb-8">
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-black/60 border border-zinc-200 dark:border-white/10 shadow-sm">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1 font-bold">
                    Selected Discipline
                  </span>
                  <p className="font-syne font-bold text-lg text-zinc-950 dark:text-white">
                    {getDisciplineName()}
                  </p>
                  <p className="text-xs text-amber-700 dark:text-amber-400 font-mono mt-0.5 font-bold">
                    {getScaleLabel()} &bull; {getTimelineDuration()}
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400 uppercase tracking-wider block font-bold">
                    Integrated Production Phases:
                  </span>
                  <div className="space-y-1.5 text-xs text-zinc-800 dark:text-zinc-300 font-medium">
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>Phase 1: Creative Treatment, Scripting & Storyboards</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>Phase 2: Principal Photography / 3D Asset Topology</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>Phase 3: VFX Compositing, ACES Grading & Atmos Audio</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>Phase 4: Multi-Master Delivery & Spatial Package</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/15 p-3 rounded-xl border border-emerald-500/30 font-bold">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Immediate Director & Lead Producer Review Guaranteed</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleLaunchWhatsApp}
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold text-sm bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-black shadow-xl shadow-amber-500/25 hover:shadow-orange-500/40 transition-all duration-300 hover:scale-[1.02] cursor-pointer group"
                >
                  <MessageSquare className="w-4 h-4 fill-black text-black" />
                  <span>Send Brief via WhatsApp (+91 8332910963)</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={handleLaunchEmail}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl font-bold text-xs bg-zinc-100 dark:bg-zinc-900/90 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-200 border border-zinc-200 dark:border-white/10 hover:border-amber-500/40 transition-all duration-300 cursor-pointer shadow-sm"
                >
                  <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Email Brief (avanisp09@gmail.com)</span>
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
