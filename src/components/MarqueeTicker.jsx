import React from 'react';
import { Sparkles } from 'lucide-react';

export default function MarqueeTicker() {
  const itemsTop = [
    "REAL-TIME LOCATION RADAR",
    "HYPERLOCAL PULSE",
    "PINNED HANGOUTS",
    "DIRECT SPONTANEOUS INVITES",
    "ZERO ALGORITHMIC DOOMSCROLLING",
    "SPONTANEOUS DESTINATIONS",
    "LIVE GROUP COORDINATION",
  ];

  const itemsBottom = [
    "LOCATION-BASED SOCIAL ENGINE",
    "BUILT FOR EXPLORERS & URBAN LIFE",
    "PRIVACY FIRST ARCHITECTURE",
    "INSTANT EVENT DROPS",
    "CONNECTED COMMUNITIES",
    "POWERED BY GOOGLE MAPS ENGINE",
    "SOLO-DEV DRIVEN INNOVATION",
  ];

  return (
    <section className="relative py-10 overflow-hidden bg-[#07080C] border-y border-white/[0.08] select-none">
      
      {/* Top Ticker: Forward Motion */}
      <div className="flex overflow-hidden relative">
        <div className="flex animate-marquee whitespace-nowrap gap-8 items-center py-1.5">
          {[...itemsTop, ...itemsTop].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6">
              <span className="font-display font-black text-xl sm:text-2xl tracking-tight uppercase text-white/90 hover:text-[#00F5D4] transition-colors">
                {item}
              </span>
              <span className="w-2 h-2 rounded-full bg-[#00F5D4] shadow-[0_0_10px_#00F5D4]"></span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Ticker: Reverse Motion with Electric Accent */}
      <div className="flex overflow-hidden relative mt-1.5">
        <div className="flex animate-marquee-reverse whitespace-nowrap gap-8 items-center py-1.5">
          {[...itemsBottom, ...itemsBottom].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6">
              <span className="font-display font-black text-xl sm:text-2xl tracking-tight uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.3)] hover:[-webkit-text-stroke:1px_#00F5D4] hover:text-[#00F5D4] transition-all">
                {item}
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#00F5D4]" />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
