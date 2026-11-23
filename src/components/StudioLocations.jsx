import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Phone, Mail, Building, Globe, MessageCircle } from 'lucide-react';

export default function StudioLocations() {
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setIstTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const locations = [
    {
      city: 'Mumbai',
      state: 'Maharashtra',
      type: 'HEADQUARTERS',
      role: 'Executive Direction & Principal Cinematography',
      description: 'Our creative nerve center. Housing executive production, commercial cinematography, agency client suites, and theatrical color grading.',
      phone: '+91 83329 10963',
      phoneLabel: 'Direct / WhatsApp',
      whatsapp: '918332910963',
      tag: 'LEAD COMMERCIAL HUB',
      badgeColor: 'bg-amber-500/15 text-amber-800 dark:text-amber-400 border-amber-500/30'
    },
    {
      city: 'Visakhapatnam',
      state: 'Andhra Pradesh',
      type: 'BRANCH OFFICE & LAB',
      role: 'Spatial Computing, XR & Real-Time Interactive',
      description: 'Dedicated to next-generation virtual production, augmented reality filters, Meta Quest & Apple Vision Pro spatial environments, and WebGL.',
      phone: '+91 93468 14960',
      phoneLabel: 'Tech Lab Line',
      whatsapp: '919346814960',
      tag: 'SPATIAL & INTERACTIVE LAB',
      badgeColor: 'bg-indigo-500/15 text-indigo-800 dark:text-indigo-400 border-indigo-500/30'
    },
    {
      city: 'Dhanbad',
      state: 'Jharkhand',
      type: 'BRANCH OFFICE & PIPELINE',
      role: '3D Asset Modeling, VFX & Render Pipeline',
      description: 'High-density computational farm for hard-surface 3D modeling, fluid/particle physics simulations, and complex multi-pass VFX compositing.',
      phone: '+91 70044 89652',
      phoneLabel: 'Pipeline Studio',
      whatsapp: '917004489652',
      tag: 'CGI & VFX FARM',
      badgeColor: 'bg-rose-500/15 text-rose-800 dark:text-rose-400 border-rose-500/30'
    }
  ];

  return (
    <section id="locations" className="relative py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-white dark:bg-[#070709] border-t border-zinc-200 dark:border-white/5 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-zinc-200 dark:border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-mono text-amber-700 dark:text-amber-400 uppercase tracking-widest mb-3 shadow-sm font-bold">
              <Globe className="w-3.5 h-3.5" />
              <span>Multi-City Infrastructure</span>
            </div>
            <h2 className="font-syne font-bold text-3xl sm:text-5xl md:text-6xl text-zinc-950 dark:text-white tracking-tight">
              Our Studio <span className="text-gradient-amber">Footprint</span>
            </h2>
          </div>

          {/* Live Studio IST Clock */}
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-[#101016]/90 border border-zinc-200 dark:border-white/10 flex items-center gap-4 self-start md:self-end shadow-sm">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 dark:text-zinc-400 block font-semibold">
                ALL HUBS ACTIVE (IST)
              </span>
              <span className="font-mono font-bold text-base text-zinc-950 dark:text-white tracking-wider">
                {istTime || '10:30:00 AM IST'}
              </span>
            </div>
          </div>
        </div>

        {/* 3 City Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {locations.map((loc) => (
            <div
              key={loc.city}
              className="bg-[#f8f9fc] dark:bg-[#101016]/90 rounded-3xl p-7 md:p-8 border border-zinc-200 dark:border-white/10 flex flex-col justify-between hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 group shadow-sm"
            >
              <div>
                {/* Top Badge */}
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span className={`text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full border ${loc.badgeColor} font-bold`}>
                    {loc.tag}
                  </span>
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 font-medium">
                    {loc.type}
                  </span>
                </div>

                {/* City & State */}
                <h3 className="font-syne font-bold text-3xl text-zinc-950 dark:text-white mb-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {loc.city}
                </h3>
                <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-4 font-semibold">
                  {loc.state}, India
                </p>

                {/* Specialization */}
                <div className="p-3.5 rounded-xl bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/5 mb-4 shadow-sm">
                  <span className="text-[10px] font-mono uppercase text-amber-700 dark:text-amber-400 font-bold block mb-0.5">
                    Hub Specialization:
                  </span>
                  <p className="text-xs text-zinc-900 dark:text-white font-semibold">
                    {loc.role}
                  </p>
                </div>

                <p className="text-xs text-zinc-700 dark:text-zinc-400 font-normal leading-relaxed mb-6">
                  {loc.description}
                </p>
              </div>

              {/* Contact Footer */}
              <div className="pt-6 border-t border-zinc-200 dark:border-white/10 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500">{loc.phoneLabel}:</span>
                  <a
                    href={`tel:${loc.phone.replace(/\s+/g, '')}`}
                    className="text-zinc-950 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 font-bold transition-colors"
                  >
                    {loc.phone}
                  </a>
                </div>

                <a
                  href={`https://wa.me/${loc.whatsapp}?text=${encodeURIComponent(`Hello Avani Studio ${loc.city}, I would like to connect with your team.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 text-xs font-mono text-zinc-900 dark:text-zinc-200 hover:text-amber-700 dark:hover:text-amber-400 border border-zinc-200 dark:border-white/10 transition-colors cursor-pointer shadow-sm font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Direct WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
