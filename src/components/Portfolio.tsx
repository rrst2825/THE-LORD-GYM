import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, Calendar, CheckCircle2 } from 'lucide-react';

const cases = [
  {
    id: 'case-1',
    name: 'Pratik Sharma',
    type: 'Body Recomposition',
    duration: '6 Months',
    beforeWeight: '94 kg',
    afterWeight: '81 kg',
    stats: 'Lost 13kg of visceral fat while building solid shoulder & lat width.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    achievements: ['Corrected lower back pelvic tilt', 'Bench Press: 60kg to 110kg', 'Learned proper macro ratios']
  },
  {
    id: 'case-2',
    name: 'Rohan Mehta',
    type: 'Lean Hypertrophy Mass',
    duration: '4 Months',
    beforeWeight: '62 kg',
    afterWeight: '71 kg',
    stats: 'Gained 9kg of clean skeletal muscle mass through high volume compound loads.',
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80',
    achievements: ['Overcame chronic shoulder impingement', 'Squat Depth: Perfect parallel depth achieved', 'Consistent 5-day splits']
  },
  {
    id: 'case-3',
    name: 'Amit Patel',
    type: 'Strength & Powerlifting',
    duration: '8 Months',
    beforeWeight: '85 kg',
    afterWeight: '83 kg',
    stats: 'Optimized metabolic rate, dropped body fat percentage from 24% down to 14%.',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    achievements: ['Deadlift form fully optimized', 'PR squat doubled from 80kg to 160kg', 'Enhanced cardio capacity']
  }
];

export default function Portfolio() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const currentCase = cases[selectedIdx];

  return (
    <section id="portfolio" className="py-32 border-b border-white/[0.05] bg-[#040404] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
          <div className="space-y-4">
            <span className="text-xs tracking-[0.4em] uppercase text-[#dfb15b] font-semibold block">
              MEMBER WALL OF HONOR
            </span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight uppercase text-white">
              VERIFIED PHYSICAL <br />
              <span className="font-serif italic capitalize tracking-normal text-[#dfb15b]">TRANSFORMATIONS</span>
            </h2>
          </div>
          <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-xs">
            Real physical transformations from actual members of The Lord&apos;s Gym Sachin. No artificial metrics, only sweat and mechanical precision.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Selector Navigation */}
          <div className="lg:col-span-4 flex flex-col justify-center space-y-4">
            {cases.map((item, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedIdx(idx)}
                  className={`text-left p-6 rounded-2xl border transition-all duration-500 flex flex-col justify-between ${
                    isSelected 
                      ? 'bg-white/[0.02] border-[#dfb15b]/40 shadow-xl' 
                      : 'bg-transparent border-transparent hover:bg-white/[0.01] hover:border-white/5'
                  }`}
                >
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono tracking-widest text-[#dfb15b] uppercase block">
                      {item.type}
                    </span>
                    <h3 className={`text-lg font-bold uppercase tracking-wide transition-colors duration-300 ${
                      isSelected ? 'text-white' : 'text-neutral-400'
                    }`}>
                      {item.name}
                    </h3>
                  </div>
                  
                  <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-wider text-neutral-500 mt-4">
                    <span>DURATION</span>
                    <span className={isSelected ? 'text-[#dfb15b]' : ''}>{item.duration}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Card Display */}
          <div className="lg:col-span-8 bg-white/[0.01] border border-white/[0.04] p-8 md:p-12 rounded-[2rem] flex flex-col md:flex-row gap-10 items-stretch">
            
            {/* Case Details */}
            <div className="flex-1 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div>
                  <span className="inline-flex items-center gap-2 bg-[#dfb15b]/10 border border-[#dfb15b]/20 text-[#dfb15b] px-3.5 py-1.5 rounded-full text-[9px] font-mono uppercase tracking-widest">
                    <Trophy className="w-3.5 h-3.5" />
                    {currentCase.type}
                  </span>
                  <h3 className="text-2xl font-light uppercase tracking-wide text-white mt-4">
                    {currentCase.name}
                  </h3>
                </div>

                <p className="text-xs md:text-sm text-neutral-400 leading-relaxed font-light">
                  {currentCase.stats}
                </p>

                {/* Weights Comparison */}
                <div className="grid grid-cols-2 gap-4 border-y border-white/[0.04] py-6">
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono block mb-1">
                      Before Training
                    </span>
                    <span className="text-2xl font-light font-mono text-neutral-400">
                      {currentCase.beforeWeight}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#dfb15b] uppercase tracking-widest font-mono block mb-1">
                      Post-Transformation
                    </span>
                    <span className="text-2xl font-light font-mono text-[#dfb15b]">
                      {currentCase.afterWeight}
                    </span>
                  </div>
                </div>

                {/* Key Accomplishments */}
                <div className="space-y-3">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono block">
                    Core Achievements
                  </span>
                  <div className="space-y-2">
                    {currentCase.achievements.map((ach, aIdx) => (
                      <div key={aIdx} className="flex items-center gap-2.5 text-xs text-neutral-300 font-light">
                        <CheckCircle2 className="w-4 h-4 text-[#dfb15b] shrink-0" />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-neutral-500 uppercase tracking-widest font-mono">
                <Calendar className="w-3.5 h-3.5" />
                <span>Verified in Sachin, Surat</span>
              </div>
            </div>

            {/* Case Visual */}
            <div className="w-full md:w-1/2 relative rounded-2xl overflow-hidden min-h-[240px] md:min-h-0 bg-neutral-900 border border-white/5">
              <img
                src={currentCase.image}
                alt={currentCase.name}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover filter brightness-[0.55] grayscale hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
              <div className="absolute bottom-4 left-4 z-20 text-[10px] font-mono tracking-widest uppercase text-white/50">
                PROPORTIONAL FREQUENCY LIFT
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
