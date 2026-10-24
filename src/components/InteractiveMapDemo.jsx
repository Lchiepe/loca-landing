import React, { useState } from 'react';
import { Compass, Users, MapPin, Zap, Flame, Radio, Clock, Eye } from 'lucide-react';

export default function InteractiveMapDemo() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSpot, setSelectedSpot] = useState(null);

  const spots = [
    {
      id: 1,
      category: 'study',
      name: 'Stauffer Library — 3rd Floor Quiet Zone',
      coords: '44.2281° N, 76.4950° W',
      activeUsers: 8,
      status: 'High Productivity Zone',
      top: '32%',
      left: '42%',
      type: 'Campus Study',
      icon: '📚'
    },
    {
      id: 2,
      category: 'social',
      name: 'Kingston Market Square Hub',
      coords: '44.2305° N, 76.4812° W',
      activeUsers: 24,
      status: 'Live Street Music & Hangouts',
      top: '55%',
      left: '68%',
      type: 'Hotspot',
      icon: '☕'
    },
    {
      id: 3,
      category: 'tech',
      name: 'Queen\'s Goodwin Hall Lab 234',
      coords: '44.2269° N, 76.4912° W',
      activeUsers: 12,
      status: 'Software Design Project Hack Night',
      top: '64%',
      left: '30%',
      type: 'CS Cohort',
      icon: '💻'
    },
    {
      id: 4,
      category: 'social',
      name: 'Breakwater Park & Lakefront',
      coords: '44.2215° N, 76.5020° W',
      activeUsers: 19,
      status: 'Sunset Walk & Frisbee Crew',
      top: '80%',
      left: '50%',
      type: 'Outdoors',
      icon: '🌅'
    }
  ];

  const filteredSpots = selectedCategory === 'all' 
    ? spots 
    : spots.filter(s => s.category === selectedCategory);

  return (
    <section id="live-demo" className="py-24 relative bg-[#090A10] border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#914BF1]/20 border border-[#914BF1]/30 text-[#C084FC] text-xs font-mono uppercase mb-4">
            <Radio className="w-3.5 h-3.5 animate-pulse text-[#00F5D4]" />
            <span>INTERACTIVE RADAR SIMULATOR</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
            EXPLORE THE <span className="text-gradient">QUEEN'S / KINGSTON</span> GRID
          </h2>
          <p className="mt-4 text-gray-400 text-sm sm:text-base">
            Click on active radar signals below to simulate how Loco locates friends, events, and campus energy in real time without algorithm intervention.
          </p>

          {/* Interactive filter pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {[
              { id: 'all', label: 'All Signals (4)' },
              { id: 'study', label: '📚 Study Spots' },
              { id: 'social', label: '☕ Social & Hotspots' },
              { id: 'tech', label: '💻 CS & Tech Meetups' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setSelectedCategory(tab.id);
                  setSelectedSpot(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-mono uppercase transition-all ${
                  selectedCategory === tab.id
                    ? 'bg-[#914BF1] text-white font-bold shadow-lg shadow-[#914BF1]/40 border border-[#C084FC]'
                    : 'bg-[#151622] text-gray-400 hover:text-white border border-white/5 hover:border-white/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Map Canvas Window */}
        <div className="relative w-full h-[540px] rounded-3xl bg-[#0D0E16] border border-white/10 overflow-hidden shadow-2xl">
          
          {/* Map Grid and Skyline Backdrop */}
          <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
          
          <img 
            src="/assets/images/skyline2.png" 
            alt="City Skyline" 
            className="absolute bottom-0 left-0 right-0 h-44 w-full object-cover opacity-15 pointer-events-none mix-blend-screen"
            onError={(e) => { e.target.style.display = 'none'; }}
          />

          {/* Radar Center Coordinate Overlay */}
          <div className="absolute top-4 left-4 z-20 bg-[#121320]/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 font-mono text-[11px] text-gray-300">
            <span className="text-[#00F5D4]">CENTER:</span> KINGSTON, ON // QUEEN'S CAMPUS
          </div>

          <div className="absolute top-4 right-4 z-20 bg-[#121320]/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 font-mono text-[11px] text-gray-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#DFFE00] animate-ping"></span>
            <span>SIMULATION SPEED: 1X</span>
          </div>

          {/* Interactive Spot Pins */}
          {filteredSpots.map(spot => {
            const isSelected = selectedSpot?.id === spot.id;
            return (
              <div
                key={spot.id}
                style={{ top: spot.top, left: spot.left }}
                onClick={() => setSelectedSpot(spot)}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer group focus:outline-none"
              >
                {/* Ping rings */}
                <div className={`absolute -inset-3 rounded-full opacity-70 animate-ping ${
                  isSelected ? 'bg-[#DFFE00]' : 'bg-[#914BF1]'
                }`} />

                {/* Marker Pin */}
                <div className={`relative px-3 py-2 rounded-2xl flex items-center gap-2 border shadow-xl transition-all transform group-hover:scale-110 ${
                  isSelected 
                    ? 'bg-[#DFFE00] text-black border-white shadow-[#DFFE00]/40 font-bold'
                    : 'bg-[#151624] text-white border-white/15 hover:border-[#914BF1]'
                }`}>
                  <span className="text-base">{spot.icon}</span>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-display font-extrabold tracking-tight leading-none whitespace-nowrap">
                      {spot.name.split('—')[0]}
                    </span>
                    <span className={`text-[9px] font-mono leading-tight mt-0.5 ${isSelected ? 'text-black/80' : 'text-[#00F5D4]'}`}>
                      ● {spot.activeUsers} friends active
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Active Spot Detail Drawer / Panel */}
          {selectedSpot && (
            <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-96 z-30 bg-[#161726]/95 backdrop-blur-xl p-5 rounded-2xl border border-[#914BF1]/50 shadow-2xl animate-in fade-in slide-in-from-bottom-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#914BF1]/30 text-[#DFFE00] border border-[#914BF1]/30">
                    {selectedSpot.type}
                  </span>
                  <h3 className="text-base font-bold text-white mt-2 leading-tight">
                    {selectedSpot.name}
                  </h3>
                  <p className="text-xs font-mono text-gray-400 mt-1">
                    {selectedSpot.coords}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedSpot(null)}
                  className="text-gray-400 hover:text-white p-1 text-sm font-mono"
                >
                  ✕
                </button>
              </div>

              <div className="my-3 py-2.5 px-3 rounded-xl bg-white/5 border border-white/5">
                <p className="text-xs text-gray-300">
                  <strong className="text-[#00F5D4]">Live Activity:</strong> {selectedSpot.status}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400">● {selectedSpot.activeUsers} active on Loco</span>
                <a
                  href="#waitlist"
                  className="px-3 py-1.5 rounded-lg bg-[#914BF1] text-white font-bold uppercase text-[10px] hover:bg-[#802fe6] transition-colors"
                >
                  Join Circle
                </a>
              </div>
            </div>
          )}

          {/* Helper hint if no spot clicked */}
          {!selectedSpot && (
            <div className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-20 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-xs font-mono text-gray-400 items-center gap-2">
              <Eye className="w-3.5 h-3.5 text-[#DFFE00]" />
              <span>Click any radar signal marker to inspect live location telemetries</span>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
