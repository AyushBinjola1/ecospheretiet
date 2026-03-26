import React from 'react';
import { motion } from 'framer-motion';

export default function StatCard({ label, value, unit, icon: Icon, isEcoMode = false, highlightColor = '#00ff9d' }) {
  return (
    <div className={`p-4 rounded-xl border transition-all duration-300 ${isEcoMode ? 'border-[#00ff9d]/40 bg-[#00ff9d]/10' : 'border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)]'}`}>
      <div className="flex items-center gap-2 mb-2 text-[#94a3b8]">
        {Icon && <Icon className="w-4 h-4" />}
        <span className="text-sm font-medium uppercase tracking-wider">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <motion.span 
          key={value}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`text-3xl font-heading font-bold ${isEcoMode ? 'text-[#00ff9d]' : 'text-white'}`}
        >
          {value}
        </motion.span>
        <span className="text-sm text-[#94a3b8]">{unit}</span>
      </div>
    </div>
  );
}
