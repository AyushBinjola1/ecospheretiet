import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { pledges } from '../../data/constants';
import { usePledgeCount } from '../../hooks/usePledgeCount';
import { useCountUp } from '../../hooks/useCountUp';

export default function PledgeSection() {
  const { count, userPledges, addPledge } = usePledgeCount();
  const { count: animatedCount, ref } = useCountUp(count, 2000, true);

  return (
    <section id="pledge" className="py-24 px-4 relative z-10 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-96 bg-[#00ff9d]/10 rounded-full blur-[150px] pointer-events-none z-0" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-16 bg-[#00ff9d]/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#00ff9d]/30"
          >
            <Heart className="w-8 h-8 text-[#00ff9d]" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Your Impact Starts Here</h2>
          <p className="text-[#94a3b8] text-lg max-w-2xl mx-auto">
            Data is meaningless without action. Join thousands of TIET students in making small changes that compound into massive campus-wide impact.
          </p>
        </div>

        <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-3xl p-8 md:p-12 backdrop-blur-md">
          
          <div className="text-center mb-12" ref={ref}>
            <p className="text-[#94a3b8] text-sm font-bold uppercase tracking-widest mb-2">Total Eco Pledges Taken</p>
            <div className="text-6xl md:text-8xl font-heading font-bold text-white tracking-tighter flex items-center justify-center gap-2">
              {animatedCount.toLocaleString()}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pledges.map((pledge, i) => {
              const isPledged = userPledges.includes(pledge.id);
              
              return (
                <motion.button
                  key={pledge.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => addPledge(pledge.id)}
                  disabled={isPledged}
                  className={`flex items-start text-left p-4 rounded-xl border transition-all duration-300 w-full group ${
                    isPledged 
                      ? 'bg-[#00ff9d]/10 border-[#00ff9d]/50 cursor-default' 
                      : 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.08)] cursor-pointer'
                  }`}
                >
                  <div className="text-2xl mr-4 mt-1">{pledge.icon}</div>
                  <div className="flex-1">
                    <p className={`font-medium text-sm md:text-base ${isPledged ? 'text-white' : 'text-[#f1f5f9]'}`}>
                      {pledge.text}
                    </p>
                    <p className="text-xs text-[#00ff9d] mt-1 font-medium">{pledge.impact}</p>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    {isPledged ? (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                        <CheckCircle2 className="w-6 h-6 text-[#00ff9d]" />
                      </motion.div>
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-[rgba(255,255,255,0.2)] group-hover:border-[#00ff9d]/50 transition-colors" />
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>

        </div>

        <div className="mt-12 text-center text-xs text-[#64748b]">
          <p>This site defaults to Dark Mode to reduce screen energy consumption by ~63% on OLED displays. 🖤</p>
        </div>
      </div>
    </section>
  );
}
