import React, { useState } from 'react';
import { MapPin, Navigation, Users, Bell, Sparkles, ArrowRight, Star, ShieldCheck, Zap } from 'lucide-react';

export default function Hero({ onOpenReviewModal }) {
  const [activePin, setActivePin] = useState(null);

  const mockPins = [
    { id: 1, name: 'Maya K.', action: 'Studying @ Stauffer Library', distance: '120m away', avatar: '/assets/images/avatar-1.png', top: '24%', left: '30%' },
    { id: 2, name: 'Campus Tech Mixer', action: 'Pinned by Queen\'s CS', distance: '450m away', avatar: '/assets/images/marker-1.png', top: '48%', left: '68%' },
    { id: 3, name: 'Liam & Jordan', action: 'Grabbing coffee @ Coffee Way', distance: '300m away', avatar: '/assets/images/avatar-3.png', top: '70%', left: '36%' },
  ];

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-grid-pattern">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#914BF1]/20 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-[#DFFE00]/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#00F5D4]/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Kinetic Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            
            {/* Telemetry pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161722] border border-white/10 w-fit">
              <span className="w-2 h-2 rounded-full bg-[#DFFE00] animate-pulse"></span>
              <span className="text-xs font-mono font-bold tracking-wider uppercase text-gray-300">
                KINGSTON BETA // 44.2253° N, 76.4951° W
              </span>
            </div>

            {/* Giant Bold Headline (Lando Norris style) */}
            <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-7xl tracking-tighter uppercase leading-[0.95]">
              <span className="block text-white">THE PULSE OF</span>
              <span className="block text-gradient">YOUR CITY.</span>
              <span className="block text-white/90">IN REAL TIME.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-300 max-w-xl font-normal leading-relaxed">
              Step outside the algorithm. <strong className="text-white font-semibold">LOCO</strong> connects you to real people, live events, and spontaneous plans pinned directly onto the map of your campus and city.
            </p>

            {/* CTAs & Social Proof */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#waitlist"
                className="px-8 py-4 rounded-xl bg-[#914BF1] hover:bg-[#802fe6] text-white font-bold text-sm uppercase tracking-wider shadow-xl shadow-[#914BF1]/30 hover:shadow-[#914BF1]/50 transition-all flex items-center justify-center gap-3 group"
              >
                <span>Request Early Access</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenReviewModal}
                className="px-6 py-4 rounded-xl bg-[#161722] hover:bg-[#1C1D2A] border border-white/10 hover:border-[#914BF1]/40 text-gray-200 font-medium text-sm transition-all flex items-center justify-center gap-2.5"
              >
                <Star className="w-4 h-4 text-[#DFFE00] fill-[#DFFE00]" />
                <span>Submit App Feedback</span>
              </button>
            </div>

            {/* Proof Metric Bar */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="font-display font-extrabold text-2xl text-white">0%</p>
                <p className="text-xs text-gray-400 uppercase font-mono tracking-wider">Algorithmic Feed</p>
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl text-[#DFFE00]">Real-Time</p>
                <p className="text-xs text-gray-400 uppercase font-mono tracking-wider">Proximity Radar</p>
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl text-[#00F5D4]">4.9 / 5.0</p>
                <p className="text-xs text-gray-400 uppercase font-mono tracking-wider">Tester Rating</p>
              </div>
            </div>

          </div>

          {/* Right Column: High-Tech Phone Mockup with Live Radar Animation */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            
            {/* Glowing Backdrop Frame */}
            <div className="relative w-full max-w-[340px] sm:max-w-[360px] aspect-[9/19] rounded-[48px] p-3.5 bg-gradient-to-b from-[#2D2F3F] via-[#12131C] to-[#0A0A0E] shadow-2xl shadow-[#914BF1]/30 border-2 border-white/15">
              
              {/* Phone Inner Bezel & Screen */}
              <div className="relative w-full h-full rounded-[38px] bg-[#0A0B10] overflow-hidden flex flex-col justify-between border border-white/10">
                
                {/* Dynamic Island */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-40 flex items-center justify-between px-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#12131C]"></div>
                  <div className="w-2 h-2 rounded-full bg-[#00F5D4]/80 animate-pulse"></div>
                </div>

                {/* In-App Header */}
                <div className="relative z-30 pt-9 pb-3 px-4 bg-gradient-to-b from-[#0A0B10] via-[#0A0B10]/80 to-transparent flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img 
                      src="/assets/Logo/Loca1.png" 
                      alt="Loca" 
                      className="w-6 h-6 object-contain"
                      onError={(e) => { e.target.src = '/assets/images/logo.png'; }}
                    />
                    <span className="font-display font-bold text-sm tracking-wide text-white">MYMAP</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#914BF1]/20 text-[#C084FC] border border-[#914BF1]/30">
                    LIVE
                  </span>
                </div>

                {/* Simulated Interactive Radar Map Canvas */}
                <div className="relative flex-1 w-full overflow-hidden bg-[#07080D]">
                  
                  {/* Subtle Map Grid lines */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>

                  {/* Concentric Radar Rings emitting from user */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-[#914BF1]/30 pointer-events-none animate-ping"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-[#914BF1]/20 pointer-events-none"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-white/5 pointer-events-none"></div>

                  {/* Radar Sweeping Beam */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 pointer-events-none">
                    <div className="w-full h-full rounded-full animate-radar-sweep bg-gradient-to-tr from-transparent via-[#914BF1]/10 to-[#914BF1]/30 [mask-image:radial-gradient(circle,black_50%,transparent_70%)]"></div>
                  </div>

                  {/* Center User Marker */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-[#914BF1] p-1 shadow-lg shadow-[#914BF1] flex items-center justify-center animate-bounce">
                        <img 
                          src="/assets/images/myMarker.png" 
                          alt="You" 
                          className="w-full h-full object-contain" 
                          onError={(e) => { e.target.src = '/assets/Logo/Loca1.png'; }}
                        />
                      </div>
                      <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-[#00F5D4] border-2 border-black"></span>
                    </div>
                    <span className="mt-1 px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[9px] font-mono font-bold text-white uppercase border border-white/10">
                      YOU (HQ)
                    </span>
                  </div>

                  {/* Dynamic Interactive Surrounding Pins */}
                  {mockPins.map((pin) => (
                    <div
                      key={pin.id}
                      style={{ top: pin.top, left: pin.left }}
                      className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-110"
                      onClick={() => setActivePin(activePin?.id === pin.id ? null : pin)}
                    >
                      <div className="relative group">
                        <div className="w-8 h-8 rounded-full bg-[#181926] border-2 border-[#DFFE00] p-0.5 shadow-md flex items-center justify-center overflow-hidden">
                          <img 
                            src={pin.avatar} 
                            alt={pin.name} 
                            className="w-full h-full object-cover" 
                            onError={(e) => { e.target.src = '/assets/images/avatar-1.png'; }}
                          />
                        </div>
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#DFFE00] animate-ping"></span>
                      </div>
                    </div>
                  ))}

                  {/* Active Pin Popover Card */}
                  {activePin && (
                    <div className="absolute bottom-4 left-3 right-3 z-30 bg-[#161724]/95 backdrop-blur-md p-3 rounded-xl border border-[#914BF1]/40 shadow-xl animate-in fade-in slide-in-from-bottom-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <img 
                            src={activePin.avatar} 
                            alt="" 
                            className="w-7 h-7 rounded-full object-cover border border-[#914BF1]"
                            onError={(e) => { e.target.src = '/assets/images/avatar-1.png'; }}
                          />
                          <div>
                            <p className="text-xs font-bold text-white leading-none">{activePin.name}</p>
                            <p className="text-[10px] text-gray-400">{activePin.action}</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#914BF1]/30 text-[#DFFE00]">
                          {activePin.distance}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Default Live Event Floater if no pin tapped */}
                  {!activePin && (
                    <div className="absolute bottom-4 left-3 right-3 z-30 bg-[#12131D]/90 backdrop-blur-md p-2.5 rounded-xl border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-[#914BF1]/30 flex items-center justify-center text-xs">
                          📍
                        </div>
                        <div className="text-left">
                          <p className="text-[11px] font-bold text-white leading-tight">Queen's CS Meetup</p>
                          <p className="text-[9px] text-[#00F5D4] font-mono">14 students attending now</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-[#DFFE00] font-mono">JOIN</span>
                    </div>
                  )}

                </div>

                {/* In-App Bottom Navigation Mockup */}
                <div className="relative z-30 px-6 py-3 bg-[#0D0E15] border-t border-white/10 flex items-center justify-between text-gray-400">
                  <div className="flex flex-col items-center gap-0.5 text-[#914BF1]">
                    <Navigation className="w-4 h-4" />
                    <span className="text-[8px] font-bold font-mono">MAP</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5 hover:text-white">
                    <Users className="w-4 h-4" />
                    <span className="text-[8px] font-mono">CREW</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5 hover:text-white">
                    <Bell className="w-4 h-4" />
                    <span className="text-[8px] font-mono">PULSE</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Floating Badge (Lando-style high-impact metric) */}
            <div className="hidden sm:flex absolute -bottom-6 -left-8 bg-[#12131E]/95 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-2xl flex items-center gap-3 animate-float">
              <div className="w-10 h-10 rounded-xl bg-[#DFFE00]/10 border border-[#DFFE00]/30 flex items-center justify-center text-[#DFFE00]">
                <Zap className="w-5 h-5 fill-[#DFFE00]" />
              </div>
              <div className="text-left">
                <p className="text-xs font-mono uppercase text-gray-400">Instant Pinning</p>
                <p className="text-sm font-bold text-white">Zero Clutter, 100% Real Life</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
