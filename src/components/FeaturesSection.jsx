import React from 'react';
import { Compass, Calendar, Newspaper, ArrowUpRight, Sparkles, MapPin, Share2, Users } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      sys: '01',
      title: 'Interactive MyMap & 3D Radar',
      tag: 'REAL-TIME PROXIMITY',
      description: 'Connect directly with the heartbeat of your city. Powered by native Google Maps 3D engine, MyMap allows you to broadcast your live radar, explore active hotspots in SoHo NYC and Downtown Toronto, and drop pins spontaneously without awkward "where are you?" texts.',
      screenshot: '/assets/screenshots/clean_mymap_soho_nyc.png',
      badgeColor: 'text-[#00F5D4] bg-[#00F5D4]/10 border-[#00F5D4]/30',
      stats: 'Sub-second Radar Updates',
      caption: 'MyMap 3D Radar (SoHo NYC)'
    },
    {
      sys: '02',
      title: 'Seamless Plan Creation & Sync',
      tag: 'COORDINATE TO EVENT',
      description: 'Turn any pinned map location into an event in seconds. Schedule exact times, customize duration, push directly to Google Calendar, and broadcast to targeted interest tags (#art, #photography, #music, #clubs).',
      screenshot: '/assets/screenshots/clean_plan_creation_form.png',
      badgeColor: 'text-[#00F5D4] bg-[#00F5D4]/10 border-[#00F5D4]/30',
      stats: '1-Tap Google Calendar Sync',
      caption: 'Event Creation from Map Pin'
    },
    {
      sys: '03',
      title: 'Community Circles & Live Chat',
      tag: 'GENERIC ACCOUNTS & MUTUALS',
      description: 'Discover nearby accounts (Emily Brown, Thomas Lee, Pierre, Jack Roy) matching your exact passions. Share concert tickets, confirm meetup coordinates at Dupont St, and coordinate real plans with zero feed clutter.',
      screenshot: '/assets/screenshots/clean_chat_coordination.png',
      badgeColor: 'text-[#00F5D4] bg-[#00F5D4]/10 border-[#00F5D4]/30',
      stats: 'Zero Algorithmic Manipulation',
      caption: 'Chat Coordination with Emily'
    }
  ];

  return (
    <section id="features" className="py-24 relative bg-[#07080B] border-b border-white/[0.08]">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] mb-4">
              <Sparkles className="w-3 h-3 text-[#00F5D4]" />
              <span className="text-[11px] font-mono uppercase text-gray-300">CORE ARCHITECTURE</span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-tight">
              ENGINEERED FOR <br />
              <span className="text-gradient">REAL WORLD CONTACT.</span>
            </h2>
          </div>

          <p className="text-gray-400 max-w-md text-sm sm:text-base leading-relaxed">
            Traditional social media was engineered to keep your eyes locked to a feed. <strong className="text-white">LOCA App</strong> is built to get you out into your city, exploring and sharing moments with people who matter.
          </p>
        </div>

        {/* Feature Cards Grid with Clean Screenshots */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Meta */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-2xl font-black text-white/20 group-hover:text-white/60 transition-colors">
                    SYS_{item.sys}
                  </span>
                  <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full border ${item.badgeColor}`}>
                    {item.tag}
                  </span>
                </div>

                {/* Real App Screenshot Preview Frame (Zero status bar clutter, 100% visible interface) */}
                <div className="relative h-72 sm:h-80 w-full rounded-2xl bg-gradient-to-b from-[#11121C] to-[#08080E] border border-white/10 overflow-hidden mb-6 group-hover:border-[#00F5D4]/40 transition-all shadow-inner flex items-center justify-center p-3.5">
                  {/* Mini Device Viewport */}
                  <div className="relative h-full aspect-[1080/2128] rounded-[22px] bg-black overflow-hidden border border-white/[0.15] shadow-2xl group-hover:scale-[1.03] transition-transform duration-300">
                    <img
                      src={item.screenshot}
                      alt={item.title}
                      className="w-full h-full object-contain filter brightness-95 group-hover:brightness-100 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.06] pointer-events-none"></div>
                  </div>

                  {/* Caption badge */}
                  <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
                    <span className="text-[10px] font-mono text-[#00F5D4] bg-[#0E0F18]/95 px-3 py-1 rounded-full backdrop-blur-md border border-[#00F5D4]/30 shadow-lg whitespace-nowrap">
                      {item.caption}
                    </span>
                  </div>
                </div>

                <h3 className="font-display font-extrabold text-xl text-white mb-2 group-hover:text-gradient transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal mb-6">
                  {item.description}
                </p>
              </div>

              {/* Bottom Specs */}
              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-gray-400">
                <span className="text-[#00F5D4]">{item.stats}</span>
                <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
