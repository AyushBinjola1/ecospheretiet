import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function GlassCard({ children, className, delay = 0, noAnimate = false, ...props }) {
  const baseClasses = cn(
    "transform-gpu will-change-transform rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_45px_-25px_rgba(15,23,42,0.9)] backdrop-blur-xl transition-all duration-300 ease-out hover:scale-[1.03] hover:bg-white/10 hover:shadow-[0_0_25px_rgba(0,255,150,0.25)]",
    className
  );
  
  if (noAnimate) {
    return (
      <div className={baseClasses} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={baseClasses}
      {...props}
    >
      {children}
    </motion.div>
  );
}
