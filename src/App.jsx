import React, { useState, useEffect } from 'react';
import StudioNav from './components/StudioNav';
import HeroAperture3D from './components/HeroAperture3D';
import ServicesBento from './components/ServicesBento';
import InteractiveLab from './components/InteractiveLab';
import ShowreelCinema from './components/ShowreelCinema';
import StudioLocations from './components/StudioLocations';
import ProjectEstimator from './components/ProjectEstimator';
import StudioFooter from './components/StudioFooter';

export default function App() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('asp-theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      if (metaColorScheme) metaColorScheme.content = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      if (metaColorScheme) metaColorScheme.content = 'light';
    }
    localStorage.setItem('asp-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenShowreel = () => {
    const el = document.getElementById('showreel');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPillar = (pillarId) => {
    const el = document.getElementById('estimator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white dark:bg-[#070709] min-h-screen text-zinc-950 dark:text-zinc-100 selection:bg-amber-500 selection:text-black overflow-x-hidden font-sans transition-colors duration-500">
      {/* Floating Studio Nav with Theme Switcher */}
      <StudioNav 
        onOpenShowreel={handleOpenShowreel} 
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="w-full max-w-full overflow-x-hidden">
        {/* 1. Attention: Real-Time All-Gold 3D Aperture, Shutter & Camera Hero */}
        <HeroAperture3D 
          onOpenShowreel={handleOpenShowreel} 
          theme={theme}
        />

        {/* 2. Interest: 4-Pillar Gapless Bento Grid */}
        <ServicesBento onSelectPillar={handleSelectPillar} />

        {/* 3. Desire: Interactive Experience Lab (Color Grading Slider + 3D Viewport) */}
        <InteractiveLab />

        {/* 4. Action / Proof: Cinema Showreel Theater */}
        <ShowreelCinema isOpen={showreelOpen} onClose={() => setShowreelOpen(false)} />

        {/* 5. Authority: Multi-City Studio Footprint (Mumbai, Vizag, Dhanbad) */}
        <StudioLocations />

        {/* 6. Conversion: Interactive Scope & Pipeline Estimator */}
        <ProjectEstimator />
      </main>

      {/* Cinematic Studio Footer */}
      <StudioFooter />
    </div>
  );
}
