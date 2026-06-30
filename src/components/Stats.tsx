import React from 'react';
import { motion } from 'motion/react';
import { Award, Users, Shield, TrendingUp } from 'lucide-react';

const stats = [
  {
    id: 'stat-1',
    value: '400+',
    label: 'Active Elite Members',
    icon: Users,
    desc: 'United by passion, strength, and premium training etiquette.'
  },
  {
    id: 'stat-2',
    value: '4.9★',
    label: 'Google Rating Score',
    icon: Award,
    desc: 'Based on 209+ verified high-praise reviews.'
  },
  {
    id: 'stat-3',
    value: 'lowest fee',
    label: 'Premium Value Paradigm',
    icon: Shield,
    desc: 'Unmatched value ratio offering state-of-the-art machines.'
  },
  {
    id: 'stat-4',
    value: '100%',
    label: 'Postural Guidance',
    icon: TrendingUp,
    desc: 'Certified custom guidance on every compound lift.'
  }
];

export default function Stats() {
  return (
    <section className="py-24 border-b border-white/[0.05] bg-[#040404] relative">
      <div className="absolute inset-0 bg-radial-gradient from-[#dfb15b]/[0.02] via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative bg-white/[0.01] border border-white/[0.03] p-8 rounded-3xl hover:border-[#dfb15b]/20 transition-all duration-500 group flex flex-col justify-between h-full"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-[#dfb15b] group-hover:bg-[#dfb15b]/10 transition-colors duration-500">
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <div>
                    <span className="text-3xl md:text-4xl font-light font-mono tracking-tight uppercase block text-white group-hover:text-[#dfb15b] transition-colors duration-500">
                      {item.value}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] font-medium text-neutral-300 block mt-1">
                      {item.label}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-neutral-500 font-light leading-relaxed mt-6">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
