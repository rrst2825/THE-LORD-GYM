import React from 'react';
import { Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] bg-[#040404] py-16 px-6 md:px-10 mt-auto relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch justify-between gap-12 text-sm text-neutral-400">
        
        {/* Left Side: Real Address mapping */}
        <div className="space-y-6 flex-1">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] tracking-widest uppercase text-neutral-400 font-semibold">Currently Open</span>
          </div>
          
          <div className="space-y-2">
            <h5 className="text-white text-xs tracking-[0.3em] uppercase font-bold">The Iron Headquarters</h5>
            <p className="font-light leading-relaxed max-w-md text-neutral-300">
              3rd floor, Radhika Complex, opposite L D High school, <br />
              Raj Nagar, Sachin, Surat, Gujarat 394230
            </p>
          </div>
          
          <div className="flex items-center space-x-3 pt-2 text-[#dfb15b] text-xs tracking-wider">
            <Phone className="w-4 h-4" />
            <a href="tel:08469469871" className="hover:underline font-mono">084694 69871</a>
          </div>
        </div>

        {/* Right Side: Directions and Community Stat */}
        <div className="flex flex-col justify-between items-start md:items-end gap-8 flex-1">
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center w-full md:justify-end">
            
            {/* Stacked members count from design specs */}
            <div className="flex items-center gap-3 bg-white/[0.02] border border-white/5 rounded-2xl p-3 px-4">
              <div className="flex -space-x-3">
                <div className="w-8 h-8 rounded-full border-2 border-[#040404] bg-neutral-800 flex items-center justify-center text-[9px] font-bold text-neutral-400">S</div>
                <div className="w-8 h-8 rounded-full border-2 border-[#040404] bg-[#dfb15b]/20 flex items-center justify-center text-[9px] font-bold text-[#dfb15b]">L</div>
                <div className="w-8 h-8 rounded-full border-2 border-[#040404] bg-neutral-600 flex items-center justify-center text-[9px] font-bold text-white">G</div>
              </div>
              <span className="text-[10px] tracking-widest uppercase text-neutral-400 font-semibold">
                Join 400+ Members
              </span>
            </div>

            {/* Map link formatted precisely like the spec */}
            <a 
              href="https://maps.google.com/?q=The+Lords+Gym+Radhika+Complex+Sachin+Surat" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group border border-white/10 hover:border-[#dfb15b]/40 p-4 px-6 rounded-2xl bg-white/[0.01] transition-all duration-500 flex items-center gap-4 text-left"
            >
              <div>
                <span className="text-white block text-[10px] tracking-wider uppercase font-semibold mb-0.5">Directions <span>→</span></span>
                <span className="text-[10px] text-neutral-500 font-light">Open in Google Maps</span>
              </div>
              <MapPin className="w-4 h-4 text-[#dfb15b] group-hover:scale-110 transition-transform" />
            </a>
          </div>

          <p className="text-[11px] text-neutral-600 tracking-widest uppercase">
            © 2026 The Lord&apos;s Gym Sachin. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
