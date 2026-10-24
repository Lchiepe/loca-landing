import React from 'react';
import { Sparkles, Radio, Compass, Zap, Flame } from 'lucide-react';

export default function MarqueeTicker() {
  const itemsTop = [
    "REAL-TIME RADAR",
    "HYPERLOCAL PULSE",
    "PINNED HANGOUTS",
    "QUEEN'S UNIVERSITY NETWORK",
    "ZERO ALGORITHMIC DOOMSCROLLING",
    "SPONTANEOUS DESTINATIONS",
    "LIVE GROUP COORDINATION",
  ];

  const itemsBottom = [
    "LOCATION-BASED SOCIAL ENGINE",
    "BUILT FOR STUDENTS & EXPLORERS",
    "PRIVACY FIRST ARCHITECTURE",
    "INSTANT EVENT DROPS",
    "CONNECTED COMMUNITIES",
    "POWERED BY GOOGLE MAPS ENGINE",
    "SOLO-DEV DRIVEN INNOVATION",
  ];

  return (
    <section className="relative py-12 overflow-hidden bg-[#0A0B10] border-y border-white/10 select-none">
      
      {/* Top Ticker: Forward Motion */}
      <div className="flex overflow-hidden relative">
        <div className="flex animate-marquee whitespace-nowrap gap-8 items-center py-2">
          {[...itemsTop, ...itemsTop].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6">
              <span className="font-display font-black text-2xl sm:text-3xl tracking-tighter uppercase text-white/90 hover:text-[#DFFE00] transition-colors">
                {item}
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#914BF1] shadow-[0_0_10px_#914BF1]"></span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Ticker: Reverse Motion with Electric Accent */}
      <div className="flex overflow-hidden relative mt-2">
        <div className="flex animate-marquee-reverse whitespace-nowrap gap-8 items-center py-2">
          {[...itemsBottom, ...itemsBottom].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6">
              <span className="font-display font-black text-2xl sm:text-3xl tracking-tighter uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.4)] hover:[-webkit-text-stroke:1px_#DFFE00] hover:text-[#DFFE00] transition-all">
                {item}
              </span>
              <Sparkles className="w-4 h-4 text-[#DFFE00]" />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
