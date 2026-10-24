import React from 'react';
import { Compass, Calendar, Newspaper, ArrowUpRight, Sparkles, MapPin, Share2, Users } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      sys: '01',
      title: 'Interactive MyMap & Radar',
      tag: 'REAL-TIME PROXIMITY',
      description: 'Connect directly with the heartbeat of your city. Powered by Google Maps engine, MyMap allows you to broadcast your live radar, explore active hotspots, and meet friends naturally without awkward "where are you?" texts.',
      screenshot: '/assets/screenshots/clean_map_radar.png',
      badgeColor: 'text-[#00F5D4] bg-[#00F5D4]/10 border-[#00F5D4]/30',
      stats: 'Sub-second Radar Updates',
      caption: 'MyMap Dark Mode Radar'
    },
    {
      sys: '02',
      title: 'Community Interest Circles',
      tag: 'GENERIC ACCOUNTS & MUTUALS',
      description: 'Find friends and community members (Emily, Thomas, Pierre, Jack) who share your exact hobbies and passion tags (#music, #clubs, #science, #gaming). Instant 1-tap messaging and coordinate sharing.',
      screenshot: '/assets/screenshots/clean_community_members.png',
      badgeColor: 'text-[#00F5D4] bg-[#00F5D4]/10 border-[#00F5D4]/30',
      stats: 'Interest-Driven Connection',
      caption: 'Community & Interest Tag Discovery'
    },
    {
      sys: '03',
      title: 'Curated Metropolitan Pulse',
      tag: 'METROPOLITAN HUBS',
      description: 'Discover popular local events categorized by Art, Photography, Sports, Gaming, and Nightlife in major centers like Downtown Toronto and New York. Know what is happening before stepping out the door.',
      screenshot: '/assets/screenshots/clean_toronto_events.png',
      badgeColor: 'text-[#00F5D4] bg-[#00F5D4]/10 border-[#00F5D4]/30',
      stats: 'Zero Algorithmic Rage-Bait',
      caption: 'Downtown Event Aggregator'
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

                {/* Real App Screenshot Preview Frame (Zero status bar clutter) */}
                <div className="relative h-60 w-full rounded-2xl bg-[#090A12] border border-white/10 overflow-hidden mb-6 group-hover:border-[#00F5D4]/40 transition-colors shadow-inner">
                  <img
                    src={item.screenshot}
                    alt={item.title}
                    className="w-full h-full object-cover object-top filter brightness-95 group-hover:brightness-100 transition-all duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                    <span className="text-[10px] font-mono text-[#00F5D4] bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm border border-white/10">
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
