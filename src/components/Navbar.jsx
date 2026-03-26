import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Flame, Trees, Home } from 'lucide-react';
import { useAQI } from '../hooks/useAQI';

const navItems = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'zone1', label: 'My Footprint', icon: Trees },
  { id: 'zone2', label: 'Campus Pulse', icon: Sun },
  { id: 'zone3', label: 'Punjab Power', icon: Flame },
  { id: 'pledge', label: 'Take Pledge', icon: Trees }
];

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { aqiData } = useAQI();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Ticker */}
      <div 
        className={`fixed top-0 w-full h-8 bg-[#00ff9d] text-[#0f172a] font-bold text-xs flex items-center overflow-hidden z-[60] transition-transform duration-300 ${scrolled ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div className="whitespace-nowrap animate-ticker flex gap-12">
          <span>🌍 LIVE ECO-STATS:</span>
          <span>CAMPUS LOAD: 4.2 MW</span>
          <span>SOLAR STATUS: ACTIVE (850kW)</span>
          <span>TREES ON CAMPUS: ~12,000</span>
          <span>{aqiData ? `${aqiData.location || 'TIET Campus'} AQI: ${aqiData.aqi} (PM2.5: ${aqiData.pm25})` : 'FETCHING AIR DATA...'}</span>
          <span>🌍 LIVE ECO-STATS:</span>
          <span>CAMPUS LOAD: 4.2 MW</span>
          <span>SOLAR STATUS: ACTIVE (850kW)</span>
          <span>TREES ON CAMPUS: ~12,000</span>
          <span>{aqiData ? `${aqiData.location || 'TIET Campus'} AQI: ${aqiData.aqi} (PM2.5: ${aqiData.pm25})` : 'FETCHING AIR DATA...'}</span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'top-0' : 'top-8'} px-4 md:px-8 py-4`}
      >
        <div className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 flex items-center justify-between ${
          scrolled ? 'bg-[rgba(15,23,42,0.8)] backdrop-blur-md border border-[rgba(255,255,255,0.1)] px-6 py-3 shadow-lg' : 'bg-transparent px-2'
        }`}>
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group transition-all duration-300" onClick={() => scrollTo('hero')}>
            <img 
              src="https://i.ibb.co/ynvv9tNZ/image.png" 
              alt="EcoSphere Logo"
              className="h-8 md:h-10 lg:h-12 w-auto object-contain drop-shadow-[0_0_10px_rgba(0,255,150,0.6)] group-hover:scale-105 transition-all duration-300"
            />
            <div>
              <h1 className="font-heading font-bold text-lg text-white leading-tight tracking-tight">EcoSphere</h1>
              <p className="text-[10px] font-bold text-[#00ff9d] tracking-widest leading-none">TIET</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                  activeSection === item.id 
                    ? 'bg-[#00ff9d]/10 text-[#00ff9d] border border-[#00ff9d]/20' 
                    : 'text-[#94a3b8] hover:text-white hover:bg-[rgba(255,255,255,0.05)]'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {aqiData && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)] text-xs font-bold">
                <span className={`w-2 h-2 rounded-full`} style={{ backgroundColor: aqiData.aqi > 150 ? '#ef4444' : aqiData.aqi > 100 ? '#fbbf24' : '#00ff9d' }} />
                AQI {aqiData.aqi}
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-4 right-4 mt-2 bg-[#0f172a] border border-[rgba(255,255,255,0.1)] rounded-2xl p-4 shadow-2xl flex flex-col gap-2 z-50">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 ${
                  activeSection === item.id ? 'bg-[#00ff9d]/10 text-[#00ff9d]' : 'text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}
