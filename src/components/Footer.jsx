import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.05)] bg-[rgba(15,23,42,0.5)] pt-16 pb-8 px-4 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="https://i.ibb.co/ynvv9tNZ/image.png"
              alt="EcoSphere Logo"
              className="h-8 md:h-10 lg:h-12 w-auto object-contain drop-shadow-[0_0_10px_rgba(0,255,150,0.6)] transition-all duration-300 hover:scale-105"
            />
            <div>
              <h2 className="font-heading font-bold text-lg text-white leading-tight tracking-tight">EcoSphere</h2>
              <p className="text-[10px] font-bold text-[#00ff9d] tracking-widest leading-none">TIET</p>
            </div>
          </div>
          <p className="text-[#94a3b8] text-sm leading-relaxed max-w-xs">
            A hyper-local visualization engine mapping the environmental footprint of Thapar Institute of Engineering & Technology.
          </p>
        </div>

        <div>
          <h3 className="font-heading font-bold text-white mb-4 uppercase tracking-widest text-sm">Course Mapping (UEN008)</h3>
          <ul className="space-y-3 text-sm text-[#94a3b8]">
            <li><strong className="text-white">Zone 1:</strong> Ecological Footprint & Lifecycle Analysis</li>
            <li><strong className="text-white">Zone 2:</strong> Solar Energy Potential & Atmospheric Pollution</li>
            <li><strong className="text-white">Zone 3:</strong> Biomass Energy & Solid Waste Management</li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-bold text-white mb-4 uppercase tracking-widest text-sm">Data Sources</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="https://openweathermap.org/api/air-pollution" target="_blank" rel="noreferrer" className="text-[#94a3b8] hover:text-[#00ff9d] transition-colors flex items-center gap-2">
                OpenWeatherMap Air Pollution API <ExternalLink className="w-3 h-3" />
              </a>
            </li>
            <li>
              <a href="https://mnre.gov.in/" target="_blank" rel="noreferrer" className="text-[#94a3b8] hover:text-[#00ff9d] transition-colors flex items-center gap-2">
                Ministry of New and Renewable Energy <ExternalLink className="w-3 h-3" />
              </a>
            </li>
            <li>
              <a href="https://thapar.edu" target="_blank" rel="noreferrer" className="text-[#94a3b8] hover:text-[#00ff9d] transition-colors flex items-center gap-2">
                TIET Infrastructure Estimates <ExternalLink className="w-3 h-3" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-[rgba(255,255,255,0.05)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[#64748b] text-sm">
          Built with <span className="text-[#00ff9d]">💚</span> for UEN008 (Energy and Environment).
        </p>
        <p className="text-[#64748b] text-xs font-mono">
          React 18 • Vite • Tailwind v4 • Framer Motion • Recharts
        </p>
      </div>
    </footer>
  );
}
