import React from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, ArrowDown } from 'lucide-react';

export default function Hero() {
  const scrollToExplore = () => {
    const section = document.getElementById('why-choose-us');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row items-stretch overflow-hidden border-b border-white/[0.05] pt-24 bg-[#070707]">
      
      {/* Left Panel: Typography & Editorial Content */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-8 md:p-16 lg:p-20 border-r border-white/[0.05] relative z-10">
        <div className="my-auto space-y-8 max-w-xl">
          <div className="space-y-4">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#dfb15b] font-semibold block">
              SACHIN, SURAT &bull; THE HEALTH ATELIER
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-[1.05] tracking-tight uppercase">
              <span className="block overflow-hidden h-fit py-1">
                <span className="reveal-sachin-text block bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-transparent">
                  PREMIUM
                </span>
              </span>
              <span className="block overflow-hidden h-fit py-1">
                <span className="reveal-sachin-text block bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-transparent">
                  EQUIPMENT.
                </span>
              </span>
              <span className="block overflow-hidden h-fit py-1">
                <span className="reveal-sachin-text block font-serif italic capitalize tracking-normal text-[#dfb15b]">
                  Unmatched Fees.
                </span>
              </span>
            </h1>
          </div>

          <p className="text-sm md:text-base text-neutral-400 font-light leading-relaxed tracking-wide opacity-0 animate-[fadeIn_1.2s_ease-out_0.8s_forwards]">
            The absolute highest-rated workout experience in Sachin. Armed with world-class legacy mechanical strength armor, pristine cardio arrays, and dedicated mentorship pathways to reshape your reality.
          </p>

          {/* Micro Schedule details from editorial spec */}
          <div className="flex gap-8 pt-4 opacity-0 animate-[fadeIn_1.2s_ease-out_1.1s_forwards]">
            <div className="flex flex-col">
              <span className="text-2xl font-light font-mono text-[#dfb15b]">05:00 AM</span>
              <span className="text-[9px] uppercase tracking-widest text-neutral-500 mt-1">Opening Light</span>
            </div>
            <div className="h-12 w-[1px] bg-white/10"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-light font-mono text-white">10:00 PM</span>
              <span className="text-[9px] uppercase tracking-widest text-neutral-500 mt-1">Closing Rest</span>
            </div>
          </div>

          <div className="pt-6 opacity-0 animate-[fadeIn_1.2s_ease-out_1.4s_forwards]">
            <button 
              onClick={scrollToExplore}
              className="group flex items-center gap-3 text-[10px] tracking-widest uppercase font-bold text-[#dfb15b] hover:text-white transition-colors duration-300"
            >
              <span>Explore The Atelier</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </button>
          </div>
        </div>

        {/* Quick Stats bar on Desktop left panel */}
        <div className="hidden lg:flex items-center justify-between border-t border-white/5 pt-8 mt-12 text-[10px] tracking-[0.25em] text-neutral-500 uppercase">
          <div className="flex items-center space-x-2">
            <Clock className="w-3.5 h-3.5 text-[#dfb15b]" /> 
            <span>Open Daily (Sun: Half Day)</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-3.5 h-3.5 text-[#dfb15b]" /> 
            <span>Opp. L D High School</span>
          </div>
        </div>
      </div>

      {/* Right Panel: Parallax Image with Overlay Cards */}
      <div className="w-full lg:w-1/2 relative min-h-[55vh] lg:min-h-0 overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#070707]/90 via-transparent to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=2000&q=80" 
            alt="The Lord's Gym Sachin Interior" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter contrast-[110%] brightness-[0.4]"
          />
        </div>

        {/* Floating Features Overlay from Editorial Spec */}
        <div className="absolute bottom-8 left-8 right-8 z-20 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#070707]/50 backdrop-blur-md border border-white/10 p-6 rounded-2xl transition-all duration-300 hover:bg-[#070707]/75 hover:border-[#dfb15b]/20">
            <span className="text-[9px] font-mono text-[#dfb15b] uppercase tracking-widest block mb-2">Mechanical</span>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-1 text-white">Full Machine Lineup</h4>
            <p className="text-[11px] text-neutral-400 leading-relaxed font-light">Precision-tuned biomechanic plates & racks for maximum efficiency.</p>
          </div>
          
          <div className="bg-[#070707]/50 backdrop-blur-md border border-white/10 p-6 rounded-2xl transition-all duration-300 hover:bg-[#070707]/75 hover:border-[#dfb15b]/20">
            <span className="text-[9px] font-mono text-[#dfb15b] uppercase tracking-widest block mb-2">Pedigree</span>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-1 text-white">Expert Mentors</h4>
            <p className="text-[11px] text-neutral-400 leading-relaxed font-light">Certified trainers providing exact postures, diet formulas & form correction.</p>
          </div>
        </div>
      </div>

    </section>
  );
}
