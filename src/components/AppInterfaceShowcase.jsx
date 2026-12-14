import React, { useState } from 'react';
import { Smartphone, Sparkles, MapPin, MessageSquare, Users, Calendar } from 'lucide-react';

export default function AppInterfaceShowcase() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const screens = [
    {
      id: 'map',
      title: '3D Interactive MyMap',
      category: 'EXPLORE YOUR CITY',
      image: 'assets/screenshots/clean_mymap_soho_nyc.png',
      description: 'See your city come alive in 3D. Tap any spot on the map to check out what is happening nearby, save your favorite places, or drop a pin for friends.',
      highlights: [
        'Smooth 3D dark-mode city map',
        'Search any neighborhood or spot instantly',
        'See live events and nearby places at a glance'
      ]
    },
    {
      id: 'nearby',
      title: 'Discover New Places',
      category: 'CURATED SPOTS NEARBY',
      image: 'assets/screenshots/clean_mymap_nearby_nyc.png',
      description: 'Swipe through top-rated cafes, bars, parks, and hidden gems right around you—complete with distance, ratings, and 1-tap directions.',
      highlights: [
        'Swipeable cards for nearby hotspots',
        'Filter by food, coffee, bars, parks, and more',
        'Save favorites or share spots with friends'
      ]
    },
    {
      id: 'planner',
      title: 'Create Events of Any Kind',
      category: 'EVENTS & HANGOUTS',
      image: 'assets/screenshots/clean_plan_creation_form.png',
      description: 'From casual coffee meetups to concerts and community pop-ups, turn any spot on the map into an event in seconds and share it with one tap.',
      highlights: [
        'Pick any location straight from the map',
        'Sync to Google Calendar in 1 tap',
        'Tag interests like #art, #music, or #food'
      ]
    },
    {
      id: 'community',
      title: 'Find Your People',
      category: 'COMMUNITIES & FRIENDS',
      image: 'assets/screenshots/clean_generic_accounts.png',
      description: 'Meet new people and join local communities that share your exact interests—whether you are into live music, art, gaming, or exploring.',
      highlights: [
        'Match with people by shared interests',
        'Add friends and message in 1 tap',
        'Real-world connections without the feed noise'
      ]
    },
    {
      id: 'chats',
      title: 'Chat & Share Plans',
      category: 'GROUP COORDINATION',
      image: 'assets/screenshots/clean_chat_coordination.png',
      description: 'Keep everyone on the same page with built-in chat. Share event cards, concert tickets, and meetup spots without switching apps.',
      highlights: [
        'Share events and tickets right inside chat',
        'Message friends and community groups',
        'Everything synced with your daily planner'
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
            <span>SEE IT IN ACTION</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
            INSIDE THE <span className="text-teal-gradient">LOCA APP.</span>
          </h2>
          <p className="mt-4 text-gray-400 text-sm sm:text-base leading-relaxed">
            Swipe through real screens from LOCA App. From exploring your city in 3D to creating events and chatting with friends, everything is just a tap away.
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
              <span className="text-[#00F5D4]">● iOS &amp; ANDROID</span>
              <span>● BUILT FOR EVERYBODY</span>
            </div>
          </div>

          {/* Device Frame with Clean Real Screenshot */}
          <div className="lg:col-span-6 flex justify-center items-center order-1 lg:order-2">
            <div className="relative w-full max-w-[320px] sm:max-w-[340px] rounded-[46px] p-3 pt-3.5 pb-3 bg-gradient-to-b from-[#2C2E3E] via-[#12131E] to-[#08080C] shadow-2xl shadow-[#00F5D4]/15 border-2 border-white/[0.12] transition-all">
              
              {/* Speaker slit in top bezel (outside screen) */}
              <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-2.5"></div>

              {/* Phone Inner Screen (Exact 1080/2128 aspect ratio, zero side or vertical cropping) */}
              <div className="relative w-full aspect-[1080/2128] rounded-[34px] bg-black overflow-hidden border border-white/10 shadow-inner group">
                
                {/* Screenshot (Zero status bar clutter, 100% visible interface) */}
                <img
                  key={screens[selectedIdx].id}
                  src={screens[selectedIdx].image}
                  alt={screens[selectedIdx].title}
                  className="w-full h-full object-contain animate-in fade-in duration-300"
                />

                {/* Glass reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.06] pointer-events-none"></div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
