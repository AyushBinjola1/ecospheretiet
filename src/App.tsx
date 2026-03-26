import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/ui/LoadingScreen';
import ParticleBackground from './components/ui/ParticleBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/ui/PageTransition';
import HeroSection from './components/sections/HeroSection';
import Zone1Section from './components/sections/Zone1Section';
import Zone2Section from './components/sections/Zone2Section';
import Zone3Section from './components/sections/Zone3Section';
import PledgeSection from './components/sections/PledgeSection';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    if (loading) return;

    const observers: Element[] = [];
    const sections = ['hero', 'zone1', 'zone2', 'zone3', 'pledge'];

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.3,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observers.push(el);
      }
    });

    return () => {
      observers.forEach((el) => observer.unobserve(el));
    };
  }, [loading]);

  return (
    <>
      <LoadingScreen onComplete={() => setLoading(false)} />
      
      <AnimatePresence mode="wait">
        {!loading && (
          <PageTransition transitionKey="ecosphere-home">
            <div className="relative w-full bg-midnight text-text-primary overflow-x-hidden selection:bg-eco-green selection:text-midnight">
              <ParticleBackground />
              <Navbar activeSection={activeSection} />
              
              <main>
                <HeroSection />
                <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.1)] to-transparent" />
                <Zone1Section />
                <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.1)] to-transparent" />
                <Zone2Section />
                <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.1)] to-transparent" />
                <Zone3Section />
                <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.1)] to-transparent" />
                <PledgeSection />
              </main>

              <Footer />
            </div>
          </PageTransition>
        )}
      </AnimatePresence>
    </>
  );
}