import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const stages = [
  "Planting seed... 🌱",
  "Growing roots... 🌿",
  "Building ecosystem... 🌳",
  "Connecting to EcoSphere... 🌍"
];

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let interval;
    if (progress < 100) {
      interval = setInterval(() => {
        setProgress(prev => {
          const inc = Math.random() * 15;
          const next = Math.min(prev + inc, 100);
          
          if (next > 25) setStageIndex(1);
          if (next > 50) setStageIndex(2);
          if (next > 80) setStageIndex(3);
          
          if (next === 100) {
            clearInterval(interval);
            setTimeout(() => {
              setIsComplete(true);
              setTimeout(onComplete, 500);
            }, 600);
          }
          return next;
        });
      }, 300);
    }
    return () => clearInterval(interval);
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] bg-[#0f172a] flex flex-col items-center justify-center p-6"
        >
          <div className="w-full max-w-md relative flex flex-col items-center">
            
            {/* Tree Growth Visualization */}
            <div className="h-40 flex items-end justify-center mb-8 relative w-full overflow-hidden">
              <motion.div 
                className="w-4 bg-[#fbbf24] rounded-t-sm"
                style={{ 
                  height: `${progress}%`, 
                  opacity: progress > 10 ? 1 : 0,
                  transition: 'height 0.3s ease-out'
                }}
              />
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: progress > 50 ? 1 : 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
                className="absolute text-7xl"
                style={{ bottom: `${progress}%`, marginBottom: '-20px' }}
              >
                🌳
              </motion.div>
            </div>

            <div className="w-full h-2 bg-[#334155] rounded-full overflow-hidden mb-4 border border-[rgba(255,255,255,0.1)]">
              <motion.div
                className="h-full bg-[#00ff9d]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.3 }}
              />
            </div>
            
            <motion.p 
              key={stageIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[#f1f5f9] font-heading font-medium tracking-wide text-lg"
            >
              {stages[stageIndex]}
            </motion.p>
            <p className="text-[#00ff9d] font-body text-sm mt-2">{Math.floor(progress)}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
