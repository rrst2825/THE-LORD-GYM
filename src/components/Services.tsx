import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Heart, Zap, Sparkles } from 'lucide-react';

const programs = [
  {
    id: 'prog-1',
    title: 'Elite Strength Armor',
    category: 'Hypertrophy & Power',
    price: 'Lowest Fees',
    benefits: [
      'Heavy linear bearing smith racks',
      'Solid rubber compound Olympic bumpers',
      'Advanced isolating machine ergonomics',
      'Precision postural coach supervision'
    ],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    icon: Dumbbell
  },
  {
    id: 'prog-2',
    title: 'Kinetic Conditioning',
    category: 'High Intensity & Cardio',
    price: 'All-inclusive',
    benefits: [
      'High-velocity commercial treadmills',
      'Pivoting spin-bike simulator stations',
      'Cross-training rowers and ropes',
      'Full conditioning metrics integration'
    ],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    icon: Zap
  },
  {
    id: 'prog-3',
    title: 'Diet & Posture School',
    category: 'Certified Mentorship',
    price: 'Included for Members',
    benefits: [
      'Tailored macro-nutrition formulas',
      'Live body composition tracking',
      'Corrective rehabilitation movements',
      'WhatsApp support with certified guides'
    ],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    icon: Sparkles
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 border-b border-white/[0.05] bg-[#040404] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
          <div className="space-y-4">
            <span className="text-xs tracking-[0.4em] uppercase text-[#dfb15b] font-semibold block">
              OUR SERVICE MANIFESTO
            </span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight uppercase text-white">
              ELITE ATHLETIC <br />
              <span className="font-serif italic capitalize tracking-normal text-[#dfb15b]">TRAINING VISTAS</span>
            </h2>
          </div>
          <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-xs">
            A comprehensive overview of our training disciplines designed to elevate human strength, precision, and longevity.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((prog, idx) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="group relative bg-white/[0.01] border border-white/[0.04] rounded-3xl overflow-hidden hover:border-[#dfb15b]/20 transition-all duration-700 flex flex-col justify-between"
              >
                {/* Visual Header */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040404] to-transparent z-10" />
                  <img
                    src={prog.image}
                    alt={prog.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-50"
                  />
                  <div className="absolute top-4 left-4 z-20 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-mono text-[#dfb15b]">
                    {prog.category}
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#dfb15b]/10 text-[#dfb15b] border border-[#dfb15b]/20">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-lg font-bold tracking-wide uppercase text-white">
                        {prog.title}
                      </h3>
                    </div>

                    <ul className="space-y-3">
                      {prog.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-xs text-neutral-400 font-light">
                          <span className="text-[#dfb15b] text-[10px] mt-0.5">■</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-white/[0.04] pt-6 mt-8 flex justify-between items-center text-[10px] uppercase font-mono tracking-wider">
                    <span className="text-neutral-500">PRICING RATIO</span>
                    <span className="text-[#dfb15b] font-semibold">{prog.price}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
