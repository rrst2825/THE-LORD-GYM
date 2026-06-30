import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, LineChart, Target, Compass } from 'lucide-react';

const steps = [
  {
    id: 'step-1',
    num: '01',
    title: 'The Blueprint',
    subtitle: 'Postural & Goal Mapping',
    description: 'We measure your biomechanics, locate any joint restrictions, analyze current lifestyle stressors, and draft an achievable path with the lowest overall investment barrier.',
    icon: Compass
  },
  {
    id: 'step-2',
    num: '02',
    title: 'The Adaptation',
    subtitle: 'Instructional Load Phase',
    description: 'Our floor mentors personally teach you correct angles, hand positioning, and eccentric contraction tempos on our premium racks and machines. Form is king.',
    icon: Target
  },
  {
    id: 'step-3',
    num: '03',
    title: 'The Progressive Reload',
    subtitle: 'Hypertrophic Intensity',
    description: 'With compound plate loading and structured strength volume, we spark high-end muscle adaptation. We track your weights weekly so you never plateau.',
    icon: LineChart
  },
  {
    id: 'step-4',
    num: '04',
    title: 'Sovereign Wellness',
    subtitle: 'Lifestyle & Macro Balance',
    description: 'Establish ultimate metabolic clarity with custom nutrition frameworks that respect your food preferences, supported by friendly, non-judgmental atmosphere.',
    icon: ShieldCheck
  }
];

export default function Process() {
  return (
    <section id="process" className="py-32 border-b border-white/[0.05] bg-[#070707] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-24 space-y-4">
          <span className="text-xs tracking-[0.4em] uppercase text-[#dfb15b] font-semibold block">
            HOW WE CONQUER PLATEAUS
          </span>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight uppercase text-white">
            THE SYSTEMATIC <br />
            <span className="font-serif italic capitalize tracking-normal text-[#dfb15b]">TRANSFORMATION PATH</span>
          </h2>
          <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-lg">
            No guessing, no vanity routines, no wasted effort. Our four-stage methodology takes you from foundational posture to raw sovereign strength.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connecting line on large displays */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-[1px] bg-white/[0.05] z-0 -translate-y-12" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative bg-white/[0.01] border border-white/[0.04] rounded-3xl p-8 hover:border-[#dfb15b]/20 hover:bg-white/[0.02] transition-all duration-500 flex flex-col justify-between h-full z-10"
              >
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <div className="p-3 bg-[#dfb15b]/5 border border-[#dfb15b]/20 rounded-2xl text-[#dfb15b]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-3xl font-light font-mono text-neutral-700 select-none">
                      {step.num}
                    </span>
                  </div>

                  <span className="text-[10px] tracking-widest uppercase text-[#dfb15b] font-mono block mb-2">
                    {step.subtitle}
                  </span>
                  <h3 className="text-lg font-bold tracking-wide uppercase text-white mb-4">
                    {step.title}
                  </h3>
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed font-light">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
