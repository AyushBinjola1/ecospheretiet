import React from 'react';
import { motion } from 'framer-motion';

export default function SectionTitle({ badge, badgeColor = 'green', title, subtitle }) {
  const colorMap = {
    green: 'bg-[#00ff9d]/20 text-[#00ff9d] border-[#00ff9d]/30',
    amber: 'bg-[#fbbf24]/20 text-[#fbbf24] border-[#fbbf24]/30',
    red: 'bg-[#ef4444]/20 text-[#ef4444] border-[#ef4444]/30',
  };

  return (
    <div className="flex flex-col items-center justify-center text-center mb-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className={`px-4 py-1.5 rounded-full border text-sm font-semibold tracking-wider mb-4 ${colorMap[badgeColor]}`}
      >
        {badge}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="font-heading text-4xl md:text-5xl font-bold text-[#f1f5f9] mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[#94a3b8] font-body max-w-2xl mx-auto text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
