import React from 'react';
import { Sparkles } from 'lucide-react';

export default function MarqueeTicker() {
  const itemsTop = [
    "LIVE 3D CITY MAP",
    "EVENTS AROUND YOU",
    "DISCOVER NEW PLACES",
    "CHAT WITH FRIENDS",
    "FIND YOUR COMMUNITY",
    "SHARE IN ONE TAP",
    "SPONTANEOUS PLANS",
  ];

  const itemsBottom = [
    "MADE FOR EVERYBODY",
    "CONCERTS & POP-UPS",
    "COFFEE & HANGOUTS",
    "EXPLORE YOUR CITY",
    "MEET NEW PEOPLE",
    "REAL-WORLD CONNECTIONS",
    "PILOT LIVE NOW",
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
