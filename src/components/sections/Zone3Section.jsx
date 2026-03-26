import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Flame, Factory, Map as MapIcon, ArrowRight, Zap, CloudOff, Wind } from 'lucide-react';
import { stubbleData } from '../../data/constants';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';

export default function Zone3Section() {
  const [radius, setRadius] = useState(25);
  
  const currentData = stubbleData.radiusData.find(d => d.radius === radius) || stubbleData.radiusData[4];
  const energyMWh = Math.round(currentData.biomass * stubbleData.conversionFactor);
  const farmerIncome = (currentData.biomass * stubbleData.costPerTon) / 10000000; // in Crores
  const campusMonths = Math.round((energyMWh / stubbleData.tietAnnualConsumption) * 12);
  const co2Prevented = Math.round(currentData.biomass * stubbleData.co2PerTonBurned);
  const pm25Prevented = Math.round(currentData.biomass * stubbleData.pm25PerTonBurned);

  return (
    <section id="zone3" className="min-h-screen py-24 px-4 relative z-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <SectionTitle 
          badge="ZONE 3 • MACRO" 
          badgeColor="red"
          title="The Smog Solution" 
          subtitle="Punjab faces a severe stubble burning crisis every winter. What if we converted that agricultural waste into energy for the campus?"
        />

        {/* 1. VS Comparison Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <GlassCard className="bg-[#ef4444]/10 border-[#ef4444]/25 relative overflow-hidden h-full">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#ef4444]" />
            <h4 className="text-xl font-heading font-bold text-[#ef4444] flex items-center gap-2 mb-4">
              <Flame className="w-5 h-5" /> Current: Burning Stubble
            </h4>
            <ul className="space-y-3 text-[#94a3b8]">
              <li className="flex items-start gap-2"><span>❌</span> Hazardous Smog (AQI 500+)</li>
              <li className="flex items-start gap-2"><span>❌</span> Respiratory Disease Spike</li>
              <li className="flex items-start gap-2"><span>❌</span> Soil Nutrient Degradation</li>
              <li className="flex items-start gap-2"><span>❌</span> Zero Income for Farmers</li>
            </ul>
          </GlassCard>
          
          <GlassCard className="bg-[#00ff9d]/10 border-[#00ff9d]/25 relative overflow-hidden h-full">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#00ff9d]" />
            <h4 className="text-xl font-heading font-bold text-[#00ff9d] flex items-center gap-2 mb-4">
              <Factory className="w-5 h-5" /> Solution: Bio-Gas Plant
            </h4>
            <ul className="space-y-3 text-[#94a3b8]">
              <li className="flex items-start gap-2"><span>✅</span> Clean Firm Electricity</li>
              <li className="flex items-start gap-2"><span>✅</span> Clear Blue Skies</li>
              <li className="flex items-start gap-2"><span>✅</span> Bio-Char for Soil Health</li>
              <li className="flex items-start gap-2"><span>✅</span> ₹2500/ton Income to Farmers</li>
            </ul>
          </GlassCard>
        </div>

        {/* 2. Process Flow */}
        <div className="flex flex-col md:flex-row justify-between items-center max-w-5xl mx-auto py-8">
          {[
            { icon: '🌾', label: 'Collection', desc: 'Baling straw' },
            { icon: '🚛', label: 'Transport', desc: 'To local plant' },
            { icon: '🏭', label: 'Gasification', desc: 'Heating biomass' },
            { icon: '⚡', label: 'Power', desc: 'Turbine generation' },
            { icon: '🌿', label: 'Bio-Char', desc: 'Returned to soil' }
          ].map((step, i, arr) => (
            <React.Fragment key={step.label}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring" }}
                className="flex flex-col items-center text-center max-w-[120px]"
              >
                <div className="w-16 h-16 rounded-2xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-3xl mb-3 shadow-[0_0_15px_rgba(0,255,157,0.1)]">
                  {step.icon}
                </div>
                <h5 className="text-white font-bold text-sm">{step.label}</h5>
                <p className="text-xs text-[#94a3b8] mt-1">{step.desc}</p>
              </motion.div>
              {i < arr.length - 1 && (
                <div className="hidden md:block text-[#334155] animate-pulse">
                  <ArrowRight className="w-6 h-6" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* 3. Interactive Map & Calculator */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <GlassCard className="flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-heading font-bold text-white flex items-center gap-2">
                <MapIcon className="w-5 h-5 text-[#fbbf24]" /> Sourcing Radius
              </h3>
              <span className="px-3 py-1 bg-[#00ff9d]/10 text-[#00ff9d] rounded-full text-sm font-bold border border-[#00ff9d]/30">
                {radius} km
              </span>
            </div>
            
            <input 
              type="range" min="5" max="50" step="5" 
              value={radius} 
              onChange={(e) => setRadius(Number(e.target.value))} 
              className="w-full accent-[#00ff9d] mb-6" 
            />

            <div className="relative w-full aspect-square bg-[#0f172a] rounded-2xl overflow-hidden border border-white/10">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                {/* Grid lines */}
                <g stroke="rgba(255,255,255,0.03)" strokeWidth="1">
                  {[...Array(10)].map((_, i) => (
                    <React.Fragment key={i}>
                      <line x1="0" y1={i * 40} x2="400" y2={i * 40} />
                      <line x1={i * 40} y1="0" x2={i * 40} y2="400" />
                    </React.Fragment>
                  ))}
                </g>
                
                {/* Radius Circle */}
                <circle cx="200" cy="200" r={radius * 3.5} fill="rgba(0,255,157,0.05)" stroke="#00ff9d" strokeWidth="1" strokeDasharray="4 4" className="animate-pulse" />
                
                {/* TIET Center */}
                <circle cx="200" cy="200" r="4" fill="#00ff9d" />
                <text x="210" y="205" fill="white" fontSize="12" fontWeight="bold">TIET</text>

                {/* Fire Points */}
                {stubbleData.firePoints.map((pt, i) => {
                  const x = 200 + (pt.lng - stubbleData.tietCampusCenter.lng) * 850;
                  const y = 200 - (pt.lat - stubbleData.tietCampusCenter.lat) * 1100;
                  // Approx distance formula for scaling visually
                  const dist = Math.sqrt(Math.pow(x - 200, 2) + Math.pow(y - 200, 2)) / 3.5; 
                  const isCollected = dist <= radius;
                  
                  return (
                    <circle 
                      key={i} 
                      cx={x} cy={y} 
                      r={isCollected ? "3" : "2"} 
                      fill={isCollected ? '#00ff9d' : '#ef4444'} 
                      className={!isCollected ? 'animate-fire-flicker' : ''} 
                    />
                  );
                })}
              </svg>
              <div className="absolute bottom-3 left-3 flex gap-4 text-xs bg-[rgba(15,23,42,0.85)] px-3 py-1.5 rounded-xl border border-white/10">
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#ef4444]" /> Burning</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#00ff9d]" /> Collected</span>
              </div>
            </div>
          </GlassCard>

          <div className="space-y-6 h-full">
            <GlassCard className="h-full">
              <h3 className="text-xl font-heading font-bold text-white mb-6">Impact Calculator</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="h-full p-4 bg-[#fbbf24]/10 rounded-2xl border border-[#fbbf24]/30">
                  <span className="text-gray-400 text-xs uppercase tracking-wider block mb-1">Energy Gen.</span>
                  <span className="text-2xl font-semibold text-[#fbbf24]">{energyMWh.toLocaleString()} <span className="text-sm font-normal text-white/60">MWh</span></span>
                </div>
                <div className="h-full p-4 bg-[#00ff9d]/10 rounded-2xl border border-[#00ff9d]/30">
                  <span className="text-gray-400 text-xs uppercase tracking-wider block mb-1">Farmer Income</span>
                  <span className="text-2xl font-semibold text-[#00ff9d]">₹{farmerIncome.toFixed(1)} <span className="text-sm font-normal text-white/60">Cr</span></span>
                </div>
              </div>

              <div className="bg-[#00ff9d]/10 border border-[#00ff9d]/30 p-6 rounded-2xl text-center mb-6">
                <p className="text-gray-400 mb-2">Powers entire TIET Campus for</p>
                <div className="text-5xl font-heading font-bold text-[#00ff9d] mb-1">
                  {campusMonths} <span className="text-2xl">Months</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="h-full p-4 bg-[#ef4444]/10 border border-[#ef4444]/30 rounded-2xl">
                  <CloudOff className="w-4 h-4 text-[#ef4444] mb-2" />
                  <span className="block text-lg font-semibold text-white">{co2Prevented.toLocaleString()}<span className="text-xs text-white/60 ml-1">t</span></span>
                  <span className="text-xs text-gray-400">CO₂ Prevented</span>
                </div>
                <div className="h-full p-4 bg-[#ef4444]/10 border border-[#ef4444]/30 rounded-2xl">
                  <Wind className="w-4 h-4 text-[#ef4444] mb-2" />
                  <span className="block text-lg font-semibold text-white">{pm25Prevented.toLocaleString()}<span className="text-xs text-white/60 ml-1">kg</span></span>
                  <span className="text-xs text-gray-400">PM2.5 Prevented</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* 4. Fact Banner + Energy Scaling Graph */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center mt-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-[#00ff9d]/20 via-[#fbbf24]/20 to-[#00ff9d]/20 p-1 rounded-2xl"
          >
            <div className="bg-[#0f172a] rounded-xl p-8 text-center px-4 md:px-10 border border-[rgba(255,255,255,0.05)]">
              <p className="text-xl md:text-3xl font-heading font-medium text-white leading-relaxed">
                "If TIET covered <strong className="text-[#fbbf24]">40% of its rooftops</strong> with solar and partnered with just <strong className="text-[#00ff9d]">5 local villages</strong> for bio-energy, the campus could be <strong className="text-white border-b-2 border-[#00ff9d]">Carbon Neutral by 2030</strong>."
              </p>
              <p className="text-[#94a3b8] text-sm mt-6">— Calculated using EcoSphere TIET estimator</p>
            </div>
          </motion.div>

          <div className="w-full h-full rounded-2xl bg-white/5 border border-white/10 p-4 transition-all duration-300 ease-out hover:shadow-[0_0_25px_rgba(0,255,150,0.2)]">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Energy Scaling (MWh)</span>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stubbleData.radiusData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorBiomass" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00ff9d" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00ff9d" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="radius" stroke="#64748b" fontSize={10} tickFormatter={(v) => `${v}km`} />
                  <YAxis stroke="#64748b" fontSize={10} tickFormatter={(v) => `${(v * stubbleData.conversionFactor / 1000).toFixed(0)}k`} />
                  <Tooltip 
                    animationDuration={250}
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                    labelStyle={{ color: '#94a3b8' }}
                    itemStyle={{ color: '#00ff9d' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="biomass"
                    stroke="#00ff9d"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorBiomass)"
                    isAnimationActive
                    animationBegin={100}
                    animationDuration={1600}
                    animationEasing="ease-out"
                    dot={{ r: 2, fill: '#00ff9d', stroke: '#0f172a', strokeWidth: 1 }}
                    activeDot={{ r: 5, stroke: '#00ff9d', strokeWidth: 2, fill: '#0f172a' }}
                    style={{ filter: 'drop-shadow(0 0 8px rgba(0,255,157,0.45))' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
