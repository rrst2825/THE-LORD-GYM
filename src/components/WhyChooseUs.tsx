import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, Eye, Heart, Shield, HelpCircle, Flame } from 'lucide-react';

const pillars = [
  {
    id: 'pillar-1',
    title: 'The Mechanical Arsenal',
    tagline: 'Legacy Biomechanical Design',
    description: 'We host premium heavy-gauge plates, high-tensile resistance pulleys, and structural linear bearing machines. Built so that every drop of kinetic force translates into direct muscle stimulation without joint pressure.',
    icon: Dumbbell,
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'pillar-2',
    title: 'Postural Sovereignty',
    tagline: 'Certified Live Alignment',
    description: 'Never guess your angles. Our experienced instructors provide dedicated, ongoing instruction directly on the floor. Proper squats, heavy deadlifts, and overhead presses executed safely to guard your posture.',
    icon: Shield,
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'pillar-3',
    title: 'The Premium Atmosphere',
    tagline: 'Motivating Aura & Lighting',
    description: 'Designed as an inspiring industrial design space. With high-contrast focus spotlights, spacious ceiling grids, and dynamic, blood-pumping acoustics, your sensory environment is optimized for raw energy.',
    icon: Flame,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80'
  }
];

export default function WhyChooseUs() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="why-choose-us" className="py-32 border-b border-white/[0.05] relative overflow-hidden bg-[#070707]">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#dfb15b]/[0.01] rounded-full filter blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-20 space-y-4">
          <span className="text-xs tracking-[0.4em] uppercase text-[#dfb15b] font-semibold block">
            GENETIC ADVANTAGE
          </span>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight uppercase text-white">
            WHY THE LORD&apos;S <br />
            <span className="font-serif italic capitalize tracking-normal text-[#dfb15b]">Gym Reigns Supreme</span>
          </h2>
          <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-lg">
            We reject standard commercial gym templates. Here, luxury means extreme biomechanic efficiency, immaculate equipment maintenance, and mentors who actively teach you on the floor.
          </p>
        </div>

        {/* Interactive Interactive Tab Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Interactive Tab selection */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={pillar.id}
                  onClick={() => setActiveTab(idx)}
                  className={`text-left p-6 rounded-2xl border transition-all duration-500 flex items-start gap-4 ${
                    isActive 
                      ? 'bg-white/[0.02] border-[#dfb15b]/40 shadow-lg shadow-[#dfb15b]/[0.02]' 
                      : 'bg-transparent border-transparent hover:bg-white/[0.01] hover:border-white/5'
                  }`}
                >
                  <div className={`p-3 rounded-xl border transition-colors duration-500 shrink-0 ${
                    isActive 
                      ? 'bg-[#dfb15b]/10 border-[#dfb15b]/30 text-[#dfb15b]' 
                      : 'bg-white/[0.02] border-white/5 text-neutral-500'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#dfb15b] block">
                      {pillar.tagline}
                    </span>
                    <h3 className={`text-base font-semibold tracking-wide transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-neutral-400'
                    }`}>
                      {pillar.title}
                    </h3>
                    {isActive && (
                      <p className="text-xs text-neutral-400 leading-relaxed font-light pt-2 transition-all">
                        {pillar.description}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Visualizer with Image */}
          <div className="lg:col-span-7 relative rounded-[2rem] overflow-hidden border border-white/10 min-h-[350px] lg:min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-[#070707]/30 to-transparent z-10" />
                <img
                  src={pillars[activeTab].image}
                  alt={pillars[activeTab].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-[0.5] contrast-[105%]"
                />
                
                {/* Floating details badge */}
                <div className="absolute bottom-6 left-6 right-6 z-20 bg-black/40 backdrop-blur-md border border-white/5 p-4 rounded-xl flex justify-between items-center text-[10px] uppercase tracking-wider font-mono text-neutral-400">
                  <span>ATELIER STATUS: EXCELLENT</span>
                  <span className="text-[#dfb15b]">ESTD. 2018</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
