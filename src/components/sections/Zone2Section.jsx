import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Wind, Sun, Building, TrendingDown, TrendingUp, Calculator } from 'lucide-react';
import { useAQI } from '../../hooks/useAQI';
import { campusBuildings, hostelLeaderboard, examConstants, getAqiLevel } from '../../data/constants';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';

export default function Zone2Section() {
  const { aqiData, loading } = useAQI();
  const [selectedBuilding, setSelectedBuilding] = useState(campusBuildings[0]);
  
  // Exam Calculator State
  const [students, setStudents] = useState(examConstants.totalStudents);
  const [sheets, setSheets] = useState(examConstants.sheetsPerExam);
  const [exams, setExams] = useState(examConstants.examsPerSemester);

  const totalSheets = students * sheets * exams;
  const treesCut = (totalSheets * examConstants.treesPerSheet).toFixed(1);
  const co2Paper = (totalSheets * examConstants.co2PerSheet).toFixed(0);

  const sortedHostels = [...hostelLeaderboard].sort((a, b) => a.energyPerCapita - b.energyPerCapita);
  const metricBaseClass = 'h-full rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.95)]';

  return (
    <section id="zone2" className="min-h-screen py-24 px-4 relative z-10 bg-[rgba(255,255,255,0.01)]">
      <div className="max-w-6xl mx-auto space-y-8">
        <SectionTitle 
          badge="ZONE 2 • MESO" 
          badgeColor="amber"
          title="Campus Pulse" 
          subtitle="Explore the energy heartbeat of Thapar Institute. From solar rooftops to hostel rivalries and the air we breathe."
        />

        {/* 1. Live AQI Panel */}
        <GlassCard>
          <div className="flex items-center gap-3 mb-6">
            <Wind className="w-6 h-6 text-[#94a3b8]" />
            <h3 className="text-2xl font-heading font-bold text-white">Campus Air Quality</h3>
            {aqiData && (
              <span className="ml-auto flex items-center gap-2 text-xs font-bold tracking-widest px-3 py-1 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]">
                <span className={`w-2 h-2 rounded-full animate-pulse ${aqiData.isLive ? 'bg-[#00ff9d]' : 'bg-[#fbbf24]'}`} />
                {aqiData.isLive ? 'LIVE DATA' : 'SIMULATED DATA'}
              </span>
            )}
          </div>

          {loading || !aqiData ? (
            <div className="h-48 flex items-center justify-center text-[#94a3b8]">Loading atmospheric data...</div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              <div className="w-44 h-44 md:w-48 md:h-48 rounded-full flex flex-col items-center justify-center relative shrink-0"
                   style={{ border: `8px solid ${getAqiLevel(aqiData.aqi).color}` }}>
                <span className="text-5xl font-heading font-bold text-white">{aqiData.aqi}</span>
                <span className="text-sm font-bold uppercase tracking-widest mt-1" style={{ color: getAqiLevel(aqiData.aqi).color }}>
                  AQI US
                </span>
                <div className="absolute -bottom-4 bg-[#0f172a] px-4 py-1 rounded-full text-2xl border border-[rgba(255,255,255,0.1)]">
                  {getAqiLevel(aqiData.aqi).emoji}
                </div>
              </div>
              
              <div className="flex-1 w-full">
                <div className="mb-6">
                  <h4 className="text-xl font-bold text-white mb-1" style={{ color: getAqiLevel(aqiData.aqi).color }}>
                    {getAqiLevel(aqiData.aqi).label}
                  </h4>
                  <p className="text-[#94a3b8]">{getAqiLevel(aqiData.aqi).message}</p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
                  {[
                    { label: 'PM2.5', val: aqiData.pm25, unit: 'µg/m³', highlight: aqiData.pm25 > 50 },
                    { label: 'PM10', val: aqiData.pm10, unit: 'µg/m³', highlight: aqiData.pm10 > 100 },
                    { label: 'NO₂', val: aqiData.no2, unit: 'µg/m³' },
                    { label: 'SO₂', val: aqiData.so2, unit: 'µg/m³' },
                    { label: 'CO', val: aqiData.co, unit: 'µg/m³' },
                    { label: 'O₃', val: aqiData.o3, unit: 'µg/m³' }
                  ].map(p => (
                    <div key={p.label} className={`h-full p-4 rounded-2xl text-center border transform-gpu will-change-transform transition-all duration-300 ease-out hover:scale-105 hover:bg-white/10 ${p.highlight ? 'bg-[#ef4444]/10 border-[#ef4444]/35 shadow-[0_0_15px_rgba(239,68,68,0.2)] hover:shadow-[0_0_25px_rgba(239,68,68,0.28)]' : 'bg-white/5 border-white/10 hover:border-[#00ff9d]/40 hover:shadow-[0_0_25px_rgba(0,255,150,0.25)]'}`}>
                      <span className="block text-xs text-gray-400 font-medium mb-1">{p.label}</span>
                      <span className={`block text-xl font-semibold ${p.highlight ? 'text-[#ef4444]' : 'text-white'}`}>{p.val}</span>
                      <span className="block text-[11px] text-white/60">{p.unit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </GlassCard>

        {/* 2. Solar Rooftop Estimator */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <GlassCard className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <Sun className="w-6 h-6 text-[#fbbf24]" />
              <h3 className="text-2xl font-heading font-bold text-white">Solar Rooftop Potential</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              {campusBuildings.map(b => (
                <button
                  key={b.id}
                  onClick={() => setSelectedBuilding(b)}
                  className={`h-full p-4 rounded-2xl text-left border transform-gpu will-change-transform transition-all duration-300 ease-out hover:scale-[1.03] hover:bg-white/10 ${
                    selectedBuilding.id === b.id 
                      ? 'bg-[#fbbf24]/20 border-[#fbbf24] text-[#fbbf24] hover:shadow-[0_0_24px_rgba(251,191,36,0.28)]' 
                      : 'bg-white/5 border-white/10 text-[#94a3b8] hover:border-white/25 hover:shadow-[0_0_20px_rgba(0,255,150,0.16)]'
                  }`}
                >
                  <Building className="w-4 h-4 mb-2 opacity-50" />
                  <span className="text-sm font-medium line-clamp-2">{b.name}</span>
                </button>
              ))}
            </div>
            <div className="mt-auto p-5 rounded-2xl bg-[#fbbf24]/10 border border-[#fbbf24]/25">
              <h4 className="font-heading font-bold text-lg text-white mb-2">{selectedBuilding.name}</h4>
              <p className="text-sm text-[#94a3b8] mb-4">{selectedBuilding.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="text-xs text-gray-400 uppercase">Generation</span>
                  <p className="text-xl font-semibold text-[#00ff9d]">{selectedBuilding.dailyGeneration} <span className="text-sm text-white/60">kWh/day</span></p>
                </div>
                <div>
                  <span className="text-xs text-gray-400 uppercase">Consumption</span>
                  <p className="text-xl font-semibold text-[#ef4444]">{selectedBuilding.currentConsumption} <span className="text-sm text-white/60">kWh/day</span></p>
                </div>
              </div>

              <div className="w-full h-3 bg-[#0f172a] rounded-full overflow-hidden mb-2">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#fbbf24] to-[#00ff9d]"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((selectedBuilding.dailyGeneration / selectedBuilding.currentConsumption) * 100, 100)}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
              <p className="text-xs text-right text-[#94a3b8]">
                Covers {Math.round((selectedBuilding.dailyGeneration / selectedBuilding.currentConsumption) * 100)}% of demand
              </p>
              
              <p className="mt-4 text-sm font-medium text-[#fbbf24] italic border-l-2 border-[#fbbf24] pl-3 py-1">
                "Equivalent to {selectedBuilding.equivalent}"
              </p>
            </div>
          </GlassCard>

          {/* 3. Exam Paper Calculator */}
          <GlassCard className="h-full">
            <div className="flex items-center gap-3 mb-6">
              <Calculator className="w-6 h-6 text-[#00ff9d]" />
              <h3 className="text-2xl font-heading font-bold text-white">The Paper Cost of Exams</h3>
            </div>
            
            <div className="space-y-6 mb-8">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#94a3b8]">Students</span>
                  <span className="font-bold text-white">{students.toLocaleString()}</span>
                </div>
                <input type="range" min="1000" max="15000" step="500" value={students} onChange={(e) => setStudents(Number(e.target.value))} className="w-full accent-[#00ff9d]" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#94a3b8]">Sheets per Exam</span>
                  <span className="font-bold text-white">{sheets}</span>
                </div>
                <input type="range" min="5" max="40" step="1" value={sheets} onChange={(e) => setSheets(Number(e.target.value))} className="w-full accent-[#00ff9d]" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#94a3b8]">Exams per Semester</span>
                  <span className="font-bold text-white">{exams}</span>
                </div>
                <input type="range" min="1" max="10" step="1" value={exams} onChange={(e) => setExams(Number(e.target.value))} className="w-full accent-[#00ff9d]" />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className={`${metricBaseClass} text-center md:col-span-1 col-span-2`}>
                <span className="block text-2xl font-semibold text-white">{totalSheets.toLocaleString()}</span>
                <span className="text-xs text-gray-400">Total Sheets</span>
              </div>
              <div className="h-full text-center p-4 bg-[#ef4444]/10 rounded-2xl border border-[#ef4444]/30 transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(239,68,68,0.28)]">
                <span className="block text-2xl font-semibold text-[#ef4444]">{treesCut}</span>
                <span className="text-xs text-gray-400">Trees Cut</span>
              </div>
              <div className="h-full text-center p-4 bg-[#fbbf24]/10 rounded-2xl border border-[#fbbf24]/30 transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(251,191,36,0.28)]">
                <span className="block text-2xl font-semibold text-[#fbbf24]">{co2Paper}</span>
                <span className="text-xs text-gray-400">kg CO₂</span>
              </div>
            </div>

            <div className="bg-[#00ff9d]/10 border border-[#00ff9d]/30 p-4 rounded-2xl text-center">
              <p className="text-sm font-medium text-[#00ff9d]">
                Digitizing exams would save <strong>{treesCut} trees</strong> and <strong>{co2Paper} kg CO₂</strong> every semester.
              </p>
            </div>
          </GlassCard>
        </div>

        {/* 4. Hostel Energy War */}
        <GlassCard>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h3 className="text-2xl font-heading font-bold text-white mb-2">Hostel Efficiency War</h3>
              <p className="text-[#94a3b8] text-sm">Ranked by lowest energy usage per resident (kWh/day).</p>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-center">
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sortedHostels} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#00ff9d', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="energyPerCapita" radius={[4, 4, 0, 0]}>
                    {sortedHostels.map((entry, index) => {
                      let color = '#334155'; // default
                      if (index === 0) color = '#00ff9d';
                      else if (index < 3) color = '#00cc7d';
                      else if (index > sortedHostels.length - 4) color = '#ef4444';
                      return <Cell key={`cell-${index}`} fill={color} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="flex flex-col gap-3 overflow-y-auto max-h-80 pr-2 custom-scrollbar">
              {sortedHostels.map((hostel, i) => (
                <div key={hostel.name} className={`flex items-center justify-between p-4 rounded-2xl border transform-gpu will-change-transform transition-all duration-300 ease-out hover:scale-[1.02] ${
                  i === 0 ? 'bg-[#00ff9d]/10 border-[#00ff9d]/30' : 
                  i === sortedHostels.length - 1 ? 'bg-[#ef4444]/10 border-[#ef4444]/30' : 
                  'bg-white/5 border-white/10'
                }`}>
                  <div className="flex items-center gap-4">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      i === 0 ? 'bg-[#fbbf24] text-black' : 'bg-[#334155] text-white'
                    }`}>
                      {i + 1}
                    </span>
                    <span className="font-heading font-semibold text-white">{hostel.name}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <span className="block text-lg font-semibold text-white">{hostel.energyPerCapita} <span className="font-normal text-xs text-white/60">kWh</span></span>
                    </div>
                    {hostel.trend === 'down' ? <TrendingDown className="w-4 h-4 text-[#00ff9d]" /> : 
                     hostel.trend === 'up' ? <TrendingUp className="w-4 h-4 text-[#ef4444]" /> : 
                     <span className="w-4 h-4 flex items-center justify-center text-[#94a3b8]">-</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
