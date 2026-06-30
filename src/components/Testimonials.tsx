import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Heart } from 'lucide-react';

const reviews = [
  {
    id: 'rev-1',
    name: 'Suresh Vasava',
    status: 'Verified Member',
    review: 'The Lord\'s Gym has all the necessary premium equipment with the lowest fees in the whole Sachin area. Best decision of my health life.',
    rating: 5,
    date: '2 months ago'
  },
  {
    id: 'rev-2',
    name: 'Vikas G.',
    status: 'Strength Athlete',
    review: 'Outstanding atmosphere! Best gym in Raj Nagar. The gym mentors are extremely experienced and help with postures on every lift. High-quality legacy machinery.',
    rating: 5,
    date: '1 month ago'
  },
  {
    id: 'rev-3',
    name: 'Aman Mansuri',
    status: 'Powerlifter',
    review: 'A very friendly atmosphere. Proper instructions on diet and compound forms. Highly recommended for beginners who want high-tier training without overpaying.',
    rating: 5,
    date: '3 weeks ago'
  },
  {
    id: 'rev-4',
    name: 'Pooja Patel',
    status: 'Fitness Enthusiast',
    review: 'Clean and safe environment for women, with premium machines and excellent floor lighting. Best training space in Sachin, Surat.',
    rating: 5,
    date: '1 month ago'
  },
  {
    id: 'rev-5',
    name: 'Ketan Chawda',
    status: 'Active Member',
    review: 'Leg workouts here are phenomenal due to the precise hack squat and leg press line. Outstanding mechanical quality.',
    rating: 5,
    date: '2 weeks ago'
  },
  {
    id: 'rev-6',
    name: 'Mohit Rawal',
    status: 'Bodybuilding Aspirant',
    review: 'Exceptional legacy dumbbells and heavy lifting racks. The support from the gym coaches is extremely motivating.',
    rating: 5,
    date: '3 days ago'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 border-b border-white/[0.05] bg-[#070707] relative">
      <div className="absolute inset-0 bg-radial-gradient from-[#dfb15b]/[0.01] via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-24 space-y-4">
          <span className="text-xs tracking-[0.4em] uppercase text-[#dfb15b] font-semibold block">
            HONEST HUMAN VERDICTS
          </span>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight uppercase text-white">
            COMMUNITY PRAISE <br />
            <span className="font-serif italic capitalize tracking-normal text-[#dfb15b]">& Verified Feedbacks</span>
          </h2>
          <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-lg">
            Our members speak with passion. Read actual reviews from Google Maps and offline logbooks written by the lifters of Sachin, Surat.
          </p>
        </div>

        {/* Testimonials Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative bg-white/[0.01] border border-white/[0.03] hover:border-[#dfb15b]/20 p-8 rounded-3xl transition-all duration-500 flex flex-col justify-between group h-full"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div className="flex text-[#dfb15b] gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-neutral-800 group-hover:text-[#dfb15b]/10 transition-colors duration-500" />
                </div>

                <p className="text-xs md:text-sm text-neutral-300 font-light leading-relaxed tracking-wide italic">
                  &quot;{rev.review}&quot;
                </p>
              </div>

              <div className="border-t border-white/[0.04] pt-6 mt-8 flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-white block">
                    {rev.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-neutral-500 block mt-0.5 font-mono">
                    {rev.status}
                  </span>
                </div>
                <span className="text-[9px] font-mono text-neutral-600 uppercase">
                  {rev.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
