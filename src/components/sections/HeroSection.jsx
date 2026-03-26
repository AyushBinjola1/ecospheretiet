import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ChevronDown, Leaf, Sun, Flame } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function HeroSection() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen relative flex flex-col justify-center items-center overflow-hidden pt-24 pb-10 px-4">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-[#ef4444]/10 to-transparent pointer-events-none blur-[100px]" />
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#00ff9d]/10 to-transparent pointer-events-none blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#00ff9d]/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Side Labels */}
      <div className="hidden md:block absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-[#94a3b8] tracking-[0.2em] font-heading text-sm uppercase opacity-60">
        Current Reality 😷 AQI 300+
      </div>
      <div className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[#00ff9d] tracking-[0.2em] font-heading text-sm uppercase opacity-80">
        Future Potential 🌿 Carbon Neutral 2030
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-2 px-4 py-2 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] mb-8 mt-8"
        >
          <MapPin className="w-4 h-4 text-[#fbbf24]" />
          <span className="text-sm font-medium text-[#f1f5f9]">Thapar Institute of Engineering & Technology</span>
          <span className="flex items-center gap-1 ml-2 text-[#ef4444] text-xs font-bold tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#ef4444] animate-pulse" /> LIVE
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-heading font-bold tracking-tighter mb-6"
        >
          <span className="text-white">Eco</span>
          <span className="bg-gradient-to-r from-[#00ff9d] to-[#fbbf24] bg-clip-text text-transparent">Sphere</span>
          <br />
          <span className="text-4xl md:text-6xl text-[#94a3b8]">TIET</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-[#94a3b8] font-body max-w-2xl mb-12"
        >
          From your <strong className="text-white font-semibold">Backpack</strong> to the <strong className="text-white font-semibold">Biomass Plant</strong>... Explore the environmental impact of campus life.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mb-20"
        >
          <button onClick={() => scrollTo('zone1')} className="px-8 py-4 rounded-xl bg-[#00ff9d] text-[#0f172a] font-bold font-heading text-lg transform-gpu will-change-transform transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:bg-[#00cc7d] shadow-[0_0_22px_rgba(0,255,157,0.32)] hover:shadow-[0_0_30px_rgba(0,255,150,0.4)] animate-pulse">
            Enter EcoSphere
          </button>
          <button onClick={() => scrollTo('zone2')} className="px-8 py-4 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white font-bold font-heading text-lg transform-gpu will-change-transform transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:bg-[rgba(255,255,255,0.1)] hover:shadow-[0_0_24px_rgba(0,255,150,0.22)]">
            Campus Dashboard
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
          {[
            { id: 'zone1', icon: Leaf, title: 'Zone 1: Micro', desc: 'Hostel Footprint', color: 'text-[#00ff9d]' },
            { id: 'zone2', icon: Sun, title: 'Zone 2: Meso', desc: 'Campus Energy', color: 'text-[#fbbf24]' },
            { id: 'zone3', icon: Flame, title: 'Zone 3: Macro', desc: 'Punjab Smog', color: 'text-[#ef4444]' }
          ].map((card, i) => (
            <motion.div key={card.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}>
              <GlassCard className="p-4 flex items-center gap-4 cursor-pointer hover:border-[#00ff9d]/30" onClick={() => scrollTo(card.id)} noAnimate>
                <div className={`p-3 rounded-lg bg-[rgba(255,255,255,0.05)] ${card.color}`}>
                  <card.icon className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <h3 className="font-heading font-bold text-white text-lg">{card.title}</h3>
                  <p className="text-[#94a3b8] text-sm">{card.desc}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-[#94a3b8] cursor-pointer"
        onClick={() => scrollTo('zone1')}
      >
        <span className="text-xs uppercase tracking-widest mb-2 font-medium">Scroll to explore</span>
        <ChevronDown className="w-6 h-6 animate-bounce text-[#00ff9d]" />
      </motion.div>
    </section>
  );
}
