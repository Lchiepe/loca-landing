import React, { useState } from 'react';
import { Smartphone, Sparkles, MapPin, MessageSquare, Users, Calendar } from 'lucide-react';

export default function AppInterfaceShowcase() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const screens = [
    {
      id: 'map',
      title: 'MyMap 3D Radar & Grid',
      category: 'NAVIGATION & REAL-WORLD PROXIMITY',
      image: '/assets/screenshots/clean_mymap_soho_nyc.png',
      description: 'The core MyMap engine rendering native 3D dark-mode building footprints across SoHo New York and Downtown Toronto. Broadcast live radar, tap any coordinate for instant place details, and see nearby venues with zero feed clutter.',
      highlights: [
        'Native Google Maps 3D dark mode rendering',
        'Direct coordinate search (SoHo Broadway, Downtown Toronto)',
        'Sub-second location ping & spot action sheet'
      ]
    },
    {
      id: 'nearby',
      title: 'Curated Nearby Hotspots',
      category: 'SWIPEABLE VENUE RADAR',
      image: '/assets/screenshots/clean_mymap_nearby_nyc.png',
      description: 'A dedicated carousel exploring the top venues right around your selected pin (e.g. Beyond The Pale, Treinta Treinta). View authentic distances, venue ratings, and category badges without leaving the map.',
      highlights: [
        'Swipeable 8-spot nearby radar carousel',
        'Precise distance metrics (200m away) and verified tags',
        'Direct 1-tap route guidance and spot bookmarks'
      ]
    },
    {
      id: 'planner',
      title: 'Seamless Plan Creation',
      category: 'COORDINATE-TO-EVENT ENGINE',
      image: '/assets/screenshots/clean_plan_creation_form.png',
      description: 'Turn any spot on the map into a structured hangout in seconds. Select date, time duration, auto-fill address from the map pin, toggle Google Calendar sync, and broadcast to target communities.',
      highlights: [
        'Direct map-pin coordinate autofill',
        'Push to Google Calendar in 1 click',
        'Targeted community distribution (#art, #music, #photography)'
      ]
    },
    {
      id: 'community',
      title: 'Generic Circles & Mutuals',
      category: 'MEMBERS & PASSION TAGS',
      image: '/assets/screenshots/clean_generic_accounts.png',
      description: 'Discover nearby accounts and mutuals (Emily Brown, Thomas Lee, Pierre, Jack Roy) matching your exact community interests and hobbies across major metropolitan centers.',
      highlights: [
        'Interest tag matching (#music, #clubs, #science, #gaming)',
        'Direct 1-tap friend requests and messaging',
        'Transparent community networking without feed manipulation'
      ]
    },
    {
      id: 'chats',
      title: 'Direct Chat & Plan Sync',
      category: 'REAL-TIME COORDINATION',
      image: '/assets/screenshots/clean_chat_coordination.png',
      description: 'Coordinate hangouts smoothly with in-app chat threads. Share concert tickets, confirm meetup times at Dupont St, and keep group plans synced in one place.',
      highlights: [
        'Concert ticket and event preview card embedding',
        'Real-time messaging with friends and community circles',
        'Direct link to your shared daily planner'
      ]
    }
  ];

  return (
    <section id="showcase" className="py-24 relative bg-[#090A10] border-b border-white/[0.08] overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[600px] bg-[#00F5D4]/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00F5D4]/10 border border-[#00F5D4]/30 text-[#00F5D4] text-xs font-mono uppercase mb-4">
            <Smartphone className="w-3.5 h-3.5" />
            <span>AUTHENTIC PRODUCT INTERFACE</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
            INSIDE THE <span className="text-teal-gradient">LOCA APP.</span>
          </h2>
          <p className="mt-4 text-gray-400 text-sm sm:text-base leading-relaxed">
            Direct captures from the active mobile build running on Android & iOS. Designed with Flutter for fluid 60fps performance across major cities.
          </p>

          {/* Interactive Screen Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {screens.map((screen, idx) => (
              <button
                key={screen.id}
                onClick={() => setSelectedIdx(idx)}
                className={`px-4 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 ${
                  selectedIdx === idx
                    ? 'bg-[#00F5D4] text-black font-extrabold shadow-lg shadow-[#00F5D4]/30 border border-white'
                    : 'bg-[#12131F] text-gray-400 hover:text-white border border-white/[0.08] hover:border-white/20'
                }`}
              >
                <span>0{idx + 1}</span>
                <span>{screen.title.split('&')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Showcase Display: Left Details, Right Device Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Details Column */}
          <div className="lg:col-span-6 flex flex-col space-y-6 text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-gray-400 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4]"></span>
              {screens[selectedIdx].category}
            </div>

            <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
              {screens[selectedIdx].title}
            </h3>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-normal">
              {screens[selectedIdx].description}
            </p>

            {/* Bullet points */}
            <div className="space-y-3 pt-2">
              {screens[selectedIdx].highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-3 text-xs sm:text-sm text-gray-200 font-mono">
                  <div className="w-5 h-5 rounded-md bg-[#00F5D4]/15 border border-[#00F5D4]/40 flex items-center justify-center flex-shrink-0 text-[#00F5D4]">
                    ✓
                  </div>
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center gap-4 text-xs font-mono text-gray-400">
              <span className="text-[#00F5D4]">● NATIVE FLUTTER UI</span>
              <span>● DARK MODE OPTIMIZED</span>
            </div>
          </div>

          {/* Device Frame with Clean Real Screenshot */}
          <div className="lg:col-span-6 flex justify-center items-center order-1 lg:order-2">
            <div className="relative w-full max-w-[320px] sm:max-w-[340px] aspect-[9/19.5] rounded-[48px] p-3.5 bg-gradient-to-b from-[#2C2E3E] via-[#12131E] to-[#08080C] shadow-2xl shadow-[#00F5D4]/15 border-2 border-white/[0.12] transition-all">
              
              <div className="relative w-full h-full rounded-[38px] bg-black overflow-hidden border border-white/10 shadow-inner group">
                
                {/* Dynamic Island */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-30 flex items-center justify-between px-2 border border-white/10">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1A1B28]"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00F5D4] animate-pulse"></div>
                </div>

                {/* Screenshot (Zero status bar clutter) */}
                <img
                  key={screens[selectedIdx].id}
                  src={screens[selectedIdx].image}
                  alt={screens[selectedIdx].title}
                  className="w-full h-full object-cover object-top animate-in fade-in duration-300"
                />

                {/* Glass reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08] pointer-events-none"></div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
