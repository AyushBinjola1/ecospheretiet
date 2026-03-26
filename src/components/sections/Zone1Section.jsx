import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Droplets, Zap, CloudCog } from 'lucide-react';
import { hostelItems } from '../../data/constants';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import StatCard from '../ui/StatCard';

export default function Zone1Section() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [ecoMode, setEcoMode] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);

  const handleSelectItem = (item) => {
    setSelectedItem(item);
    setEcoMode(false);
    setStageIndex(0);
  };

  const activeItem = selectedItem || null;
  const currentStage = activeItem ? activeItem.lifecycle[stageIndex] : null;

  return (
    <section id="zone1" className="min-h-screen py-24 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        <SectionTitle 
          badge="ZONE 1 • MICRO" 
          badgeColor="green"
          title="The Student Backpack" 
          subtitle="Every item in your hostel room has a hidden environmental cost. Select an item to trace its journey to TIET."
        />

        {/* Item Selector Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-12">
          {hostelItems.map((item) => {
            const isSelected = activeItem?.id === item.id;
            return (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSelectItem(item)}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 ${
                  isSelected 
                    ? 'bg-[#00ff9d]/20 border-[#00ff9d] shadow-[0_0_20px_rgba(0,255,157,0.2)]' 
                    : 'bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.1)]'
                }`}
              >
                <span className="text-4xl mb-2">{item.icon}</span>
                <span className="text-sm font-heading font-medium text-white text-center line-clamp-1">{item.name}</span>
                <span className="text-[10px] text-[#94a3b8] uppercase tracking-wider mt-1">{item.category}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Dynamic Content Panel */}
        <AnimatePresence mode="wait">
          {!activeItem ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center justify-center py-20 text-[#94a3b8]"
            >
              <span className="text-6xl mb-4 animate-bounce">👆</span>
              <p className="text-xl font-heading">Select an item above to begin</p>
            </motion.div>
          ) : (
            <motion.div 
              key="content"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-[rgba(255,255,255,0.02)] p-6 rounded-2xl border border-[rgba(255,255,255,0.05)]">
                <div>
                  <h3 className="text-3xl font-heading font-bold text-white flex items-center gap-3">
                    {activeItem.icon} {activeItem.name}
                  </h3>
                  <p className="text-[#94a3b8] mt-2 italic">"{activeItem.funFact}"</p>
                </div>
                
                <button
                  onClick={() => setEcoMode(!ecoMode)}
                  className={`px-6 py-3 rounded-full font-bold transition-all duration-300 flex items-center gap-2 ${
                    ecoMode 
                      ? 'bg-[#00ff9d] text-[#0f172a] shadow-[0_0_20px_rgba(0,255,157,0.4)]' 
                      : 'bg-surface text-white border border-[rgba(255,255,255,0.2)]'
                  }`}
                >
                  {ecoMode ? '🌿 Eco Mode ON' : 'Go Eco'}
                </button>
              </div>

              {/* Eco Alternative Banner */}
              <AnimatePresence>
                {ecoMode && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-[#00ff9d]/10 border border-[#00ff9d]/30 p-4 rounded-xl flex items-center gap-4 text-[#00ff9d]">
                      <span className="text-2xl">💡</span>
                      <div>
                        <strong className="font-heading block">Alternative: {activeItem.ecoAlternative.name}</strong>
                        <span className="text-sm opacity-90">Saves {activeItem.ecoAlternative.co2Saved}kg CO₂ and {activeItem.ecoAlternative.waterSaved}L water over its lifespan.</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Total Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatCard 
                  label="Total Carbon" 
                  value={ecoMode ? (activeItem.totalCO2 - activeItem.ecoAlternative.co2Saved).toFixed(1) : activeItem.totalCO2.toFixed(1)} 
                  unit="kg CO₂" 
                  icon={CloudCog} 
                  isEcoMode={ecoMode} 
                />
                <StatCard 
                  label="Total Water" 
                  value={ecoMode ? (activeItem.totalWater - activeItem.ecoAlternative.waterSaved).toFixed(0) : activeItem.totalWater.toFixed(0)} 
                  unit="Liters" 
                  icon={Droplets} 
                  isEcoMode={ecoMode} 
                />
                <StatCard 
                  label="Impact Rating" 
                  value={ecoMode ? 'Low' : 'High'} 
                  unit="" 
                  icon={Zap} 
                  isEcoMode={ecoMode} 
                />
              </div>

              {/* Lifecycle Journey Panel */}
              <GlassCard className="mt-8 overflow-hidden p-0" noAnimate>
                <div className="p-6 border-b border-[rgba(255,255,255,0.1)]">
                  <h4 className="font-heading font-semibold text-lg text-white mb-4">Lifecycle Journey</h4>
                  <div className="flex overflow-x-auto pb-4 gap-2 scrollbar-hide">
                    {activeItem.lifecycle.map((stage, idx) => (
                      <button
                        key={idx}
                        onClick={() => setStageIndex(idx)}
                        className={`flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full border transition-colors ${
                          idx === stageIndex 
                            ? 'bg-[#fbbf24]/20 border-[#fbbf24] text-[#fbbf24]' 
                            : 'bg-transparent border-[rgba(255,255,255,0.1)] text-[#94a3b8] hover:bg-[rgba(255,255,255,0.05)]'
                        }`}
                      >
                        <span className="text-lg">{stage.icon}</span>
                        <span className="text-sm font-medium">{stage.stage}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <motion.div 
                    key={stageIndex}
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                  >
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-5xl">{currentStage.icon}</span>
                        <div>
                          <p className="text-[#fbbf24] text-sm font-bold tracking-wider uppercase">Stage {stageIndex + 1} of 6</p>
                          <h5 className="text-2xl font-heading font-bold text-white">{currentStage.stage}</h5>
                        </div>
                      </div>
                      <p className="text-[#94a3b8] text-lg">{currentStage.description}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-[rgba(255,255,255,0.03)] p-3 rounded-lg text-center">
                        <CloudCog className="w-5 h-5 mx-auto mb-1 text-[#94a3b8]" />
                        <span className="block text-white font-bold">{currentStage.co2}</span>
                        <span className="text-xs text-[#94a3b8]">kg CO₂</span>
                      </div>
                      <div className="bg-[rgba(255,255,255,0.03)] p-3 rounded-lg text-center">
                        <Droplets className="w-5 h-5 mx-auto mb-1 text-[#94a3b8]" />
                        <span className="block text-white font-bold">{currentStage.water}</span>
                        <span className="text-xs text-[#94a3b8]">Liters</span>
                      </div>
                      <div className="bg-[rgba(255,255,255,0.03)] p-3 rounded-lg text-center">
                        <Zap className="w-5 h-5 mx-auto mb-1 text-[#94a3b8]" />
                        <span className="block text-white font-bold">{currentStage.energy}</span>
                        <span className="text-xs text-[#94a3b8]">kWh</span>
                      </div>
                    </div>
                  </motion.div>

                  <div className="flex justify-between mt-8 pt-4 border-t border-[rgba(255,255,255,0.1)]">
                    <button 
                      onClick={() => setStageIndex(prev => Math.max(0, prev - 1))}
                      disabled={stageIndex === 0}
                      className="p-2 rounded-full hover:bg-[rgba(255,255,255,0.1)] disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-white"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button 
                      onClick={() => setStageIndex(prev => Math.min(activeItem.lifecycle.length - 1, prev + 1))}
                      disabled={stageIndex === activeItem.lifecycle.length - 1}
                      className="p-2 rounded-full hover:bg-[rgba(255,255,255,0.1)] disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-white"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
