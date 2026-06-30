import React from 'react';
import { Star, Phone, ArrowUpRight } from 'lucide-react';

export default function Header() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#070707]/60 backdrop-blur-xl border-b border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-24 flex items-center justify-between">
        <div className="flex items-baseline gap-1">
          <a href="#" className="text-xl md:text-2xl font-bold tracking-[0.3em] uppercase text-white hover:opacity-90 transition-opacity">
            THE LORD&apos;S <span className="text-[#dfb15b] tracking-[0.3em]">GYM</span>
          </a>
        </div>
        
        {/* Google Rating Micro Badge - Editorial design */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center space-x-2 border border-white/10 bg-white/[0.02] rounded-full px-4 py-1.5 backdrop-blur-md">
            <span className="text-[11px] font-semibold tracking-wider text-[#dfb15b]">4.9</span>
            <div className="flex text-[#dfb15b] gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-current" />
              ))}
            </div>
            <span className="text-[10px] text-neutral-400 tracking-wider font-light uppercase">(209 Reviews)</span>
          </div>
          
          <div className="h-10 w-px bg-white/10"></div>
          
          <a 
            href="tel:08469469871" 
            className="px-8 py-3 bg-[#dfb15b]/10 border border-[#dfb15b]/30 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase text-[#dfb15b] hover:bg-[#dfb15b] hover:text-black transition-colors duration-500 flex items-center gap-2"
          >
            <span>Call: 084694 69871</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Call Button */}
        <a 
          href="tel:08469469871" 
          className="md:hidden p-3 bg-[#dfb15b]/10 border border-[#dfb15b]/30 rounded-full text-[#dfb15b] hover:bg-[#dfb15b] hover:text-black transition-colors"
          aria-label="Call Now"
        >
          <Phone className="w-4 h-4" />
        </a>
      </div>
    </nav>
  );
}
