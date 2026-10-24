import React from 'react';
import { Compass, Calendar, Newspaper, ArrowUpRight, ShieldCheck, MapPin, Share2, Sparkles } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      sys: '01',
      title: 'Interactive MyMap & Radar',
      tag: 'REAL-TIME PROXIMITY',
      description: 'Connect directly with the heartbeat of your city. Powered by Google Maps engine, MyMap allows you to broadcast your live radar, explore active hotspots, and meet friends naturally without awkward "where are you?" texts.',
      icon: Compass,
      accent: '#914BF1',
      badgeColor: 'text-[#C084FC] bg-[#914BF1]/20 border-[#914BF1]/30',
      stats: 'Instant Ping Sub-second updates',
      visual: (
        <div className="relative h-48 w-full rounded-2xl bg-[#090A10] border border-white/10 overflow-hidden p-4 flex flex-col justify-between">
          <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
          <div className="flex items-center justify-between z-10">
            <span className="font-mono text-xs text-[#00F5D4] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4] animate-ping"></span>
              RADAR ACTIVE
            </span>
            <span className="text-[10px] font-mono text-gray-400">RADIUS: 1.5 KM</span>
          </div>

          <div className="relative z-10 flex items-center justify-around py-4">
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-[#914BF1]/30 border border-[#914BF1] flex items-center justify-center mx-auto mb-1 shadow-lg shadow-[#914BF1]/50">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="text-[10px] font-mono text-gray-300">Queen's Hub</span>
            </div>
            <div className="h-0.5 flex-1 bg-gradient-to-r from-[#914BF1] to-[#DFFE00] mx-2 relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] font-mono text-[#DFFE00]">340m</span>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-[#DFFE00]/20 border border-[#DFFE00] flex items-center justify-center mx-auto mb-1">
                <img src="/assets/images/avatar-2.png" alt="Friend" className="w-8 h-8 rounded-full object-cover" onError={(e) => { e.target.src = '/assets/Logo/Loca1.png'; }} />
              </div>
              <span className="text-[10px] font-mono text-gray-300">David M.</span>
            </div>
          </div>

          <div className="z-10 flex items-center justify-between text-[11px] text-gray-400 font-mono">
            <span>● 5 FRIENDS LIVE</span>
            <span className="text-[#914BF1]">MYMAP ENGINE</span>
          </div>
        </div>
      )
    },
    {
      sys: '02',
      title: 'Scheduled, Pinned & Sent',
      tag: 'SPONTANEOUS COORDINATION',
      description: 'Keep your crew informed about your plans. Send instant invites to pinned places or share destinations with loved ones. From large campus events to local Kingston businesses, be part of your city\'s live network.',
      icon: Calendar,
      accent: '#DFFE00',
      badgeColor: 'text-[#DFFE00] bg-[#DFFE00]/15 border-[#DFFE00]/30',
      stats: '1-Tap Invites Zero chaos',
      visual: (
        <div className="relative h-48 w-full rounded-2xl bg-[#090A10] border border-white/10 overflow-hidden p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5 text-[#DFFE00]" />
              INSTANT DROP PIN
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/10 text-gray-300">7:30 PM TONIGHT</span>
          </div>

          {/* Invitation Card Sample */}
          <div className="bg-[#151624] p-3 rounded-xl border border-white/10">
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-xs font-bold text-white">The Toucan Kingston</h4>
              <span className="text-[10px] font-mono text-[#DFFE00]">INVITE SENT</span>
            </div>
            <p className="text-[10px] text-gray-400">Post-midterm celebration with Software Design cohort</p>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-gray-300 font-mono">8 Attending</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-gray-300 font-mono">Princess St.</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-gray-400">
            <span>PING DELIVERY: 100%</span>
            <span className="text-[#DFFE00]">NO GROUP CHAT SPAM</span>
          </div>
        </div>
      )
    },
    {
      sys: '03',
      title: 'Hyperlocal Area Pulse',
      tag: 'LOCAL INTELLIGENCE',
      description: 'Know what is happening before you step out the door. The latest breaking campus announcements, student activities, and local news articles are curated strictly by proximity—no spam, no irrelevant global rage-bait.',
      icon: Newspaper,
      accent: '#00F5D4',
      badgeColor: 'text-[#00F5D4] bg-[#00F5D4]/15 border-[#00F5D4]/30',
      stats: 'Proximity Filter 100% Local',
      visual: (
        <div className="relative h-48 w-full rounded-2xl bg-[#090A10] border border-white/10 overflow-hidden p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
              <Newspaper className="w-3.5 h-3.5 text-[#00F5D4]" />
              CAMPUS & DOWNTOWN PULSE
            </span>
            <span className="text-[10px] font-mono text-[#00F5D4]">UPDATED 2M AGO</span>
          </div>

          {/* News item preview */}
          <div className="bg-[#151624] p-3 rounded-xl border border-white/10 flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#00F5D4]/20 flex-shrink-0 flex items-center justify-center text-xs">
              ⚡
            </div>
            <div>
              <p className="text-xs font-bold text-white leading-tight">Queen's CS Innovation Showcase</p>
              <p className="text-[10px] text-gray-400 mt-0.5">Goodwin Hall • Demos start at 4:00 PM</p>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-gray-400">
            <span>FILTER: WITHIN 2.0 KM</span>
            <span className="text-[#00F5D4]">NEWS API CURATION</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="features" className="py-24 relative bg-[#08080C] border-b border-white/10">
      
      {/* Background accents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
              <Sparkles className="w-3 h-3 text-[#DFFE00]" />
              <span className="text-xs font-mono uppercase text-gray-300">CORE ARCHITECTURE</span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-tight">
              ENGINEERED FOR <br />
              <span className="text-gradient">REAL WORLD CONTACT.</span>
            </h2>
          </div>

          <p className="text-gray-400 max-w-md text-sm sm:text-base leading-relaxed">
            Traditional social media was engineered to keep your eyes locked to a feed. Loco is built to get you out into your city, exploring and sharing moments with people who matter.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 group relative overflow-hidden"
            >
              {/* Top Meta */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-3xl font-black text-white/20 group-hover:text-white/60 transition-colors">
                    {item.sys}
                  </span>
                  <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full border ${item.badgeColor}`}>
                    {item.tag}
                  </span>
                </div>

                {/* Visual Simulation Display */}
                <div className="mb-6">
                  {item.visual}
                </div>

                <h3 className="font-display font-extrabold text-2xl text-white mb-3 group-hover:text-gradient transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-300 leading-relaxed font-normal mb-6">
                  {item.description}
                </p>
              </div>

              {/* Bottom Specs */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
                <span>{item.stats}</span>
                <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
