import React, { useState } from 'react';
import { ArrowRight, Star, ShieldCheck, Zap, Layers, MessageSquare, Compass, User, Sparkles, Users, Calendar, MapPin } from 'lucide-react';

export default function Hero({ onOpenReviewModal }) {
  const [activeScreen, setActiveScreen] = useState('map');

  const screens = {
    map: {
      title: 'MyMap 3D Radar',
      tag: 'SOHO NYC & METROPOLITAN RADAR',
      image: '/assets/screenshots/clean_mymap_soho_nyc.png',
      caption: '3D Google Maps dark mode grid in SoHo NYC with Broadway, Mercer Hotel, and live place details.',
      pill: 'SOHO NYC'
    },
    nearby: {
      title: 'Curated Nearby Spots',
      tag: 'SWIPEABLE VENUE CAROUSEL',
      image: '/assets/screenshots/clean_mymap_nearby_nyc.png',
      caption: 'Discover nearby hotspots (Beyond The Pale, Treinta Treinta) with ratings, category tags, and distance.',
      pill: 'NEARBY SPOTS'
    },
    plan: {
      title: 'Seamless Plan Creation',
      tag: 'MAP COORDINATE SYNC',
      image: '/assets/screenshots/clean_plan_creation_form.png',
      caption: 'Turn map locations into plans with custom dates, duration, Google Calendar sync, and community tags.',
      pill: 'EVENT CREATOR'
    },
    community: {
      title: 'Community Circles',
      tag: 'GENERIC PROFILES & TAGS',
      image: '/assets/screenshots/clean_generic_accounts.png',
      caption: 'Connect with community members (Emily Brown, Thomas Lee, Pierre, Jack Roy) by shared passions.',
      pill: 'MUTUAL CIRCLES'
    },
    chats: {
      title: 'Live Chat Sync',
      tag: 'REAL-TIME COORDINATION',
      image: '/assets/screenshots/clean_chat_coordination.png',
      caption: 'Direct messaging with concert tour dates, ticket shares, and spontaneous meetup coordination.',
      pill: 'DIRECT CHATS'
    }
  };

  return (
    <section className="relative min-h-screen pt-32 pb-24 flex items-center justify-center overflow-hidden bg-grid-pattern">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#914BF1]/15 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-[#00F5D4]/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#914BF1]/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Kinetic Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            
            {/* Telemetry pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#11121C] border border-white/[0.08] w-fit shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse"></span>
              <span className="text-[11px] font-mono tracking-widest uppercase text-gray-300">
                PROXIMITY ENGINE // LIVE RADAR ACTIVE
              </span>
            </div>

            {/* Giant Bold Headline */}
            <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-7xl tracking-tighter uppercase leading-[0.94]">
              <span className="block text-white">THE PULSE OF</span>
              <span className="block text-gradient">YOUR CITY.</span>
              <span className="block text-white/90">IN REAL TIME.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-gray-300 max-w-xl font-normal leading-relaxed">
              Step outside the algorithm. <strong className="text-white font-semibold">LOCA App</strong> connects you to real people, live events, and spontaneous plans pinned directly onto the map of your city.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#waitlist"
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#914BF1] to-[#7928CA] hover:from-[#8233E8] hover:to-[#6B21A8] text-white font-bold text-xs uppercase tracking-widest shadow-xl shadow-[#914BF1]/30 hover:shadow-[#914BF1]/50 transition-all flex items-center justify-center gap-3 group border border-white/10"
              >
                <span>Request Early Access</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#00F5D4]" />
              </a>

              <button
                onClick={onOpenReviewModal}
                className="px-6 py-4 rounded-xl bg-[#11121D] hover:bg-[#161725] border border-white/[0.08] hover:border-[#00F5D4]/40 text-gray-200 font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2.5"
              >
                <Star className="w-4 h-4 text-[#00F5D4] fill-[#00F5D4]" />
                <span>Submit Feedback</span>
              </button>
            </div>

            {/* Telemetry Metric Bar */}
            <div className="pt-6 border-t border-white/[0.08] grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="font-display font-extrabold text-2xl text-white">0%</p>
                <p className="text-[10px] text-gray-400 uppercase font-mono tracking-wider mt-0.5">Algorithmic Feed</p>
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl text-[#00F5D4]">Sub-100ms</p>
                <p className="text-[10px] text-gray-400 uppercase font-mono tracking-wider mt-0.5">Radar Latency</p>
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl text-white">Live Grid</p>
                <p className="text-[10px] text-gray-400 uppercase font-mono tracking-wider mt-0.5">Physical Proximity</p>
              </div>
            </div>

          </div>

          {/* Right Column: Sleek Phone Mockup displaying Live App Screenshots */}
          <div className="lg:col-span-5 flex flex-col items-center relative">
            
            {/* Interactive Screen Selector Pills */}
            <div className="mb-4 flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-xl bg-[#11121C]/90 border border-white/[0.08] backdrop-blur-md shadow-lg z-20">
              <button
                onClick={() => setActiveScreen('map')}
                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  activeScreen === 'map'
                    ? 'bg-[#00F5D4] text-black font-black shadow-md shadow-[#00F5D4]/40'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>MyMap</span>
              </button>

              <button
                onClick={() => setActiveScreen('nearby')}
                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  activeScreen === 'nearby'
                    ? 'bg-[#00F5D4] text-black font-black shadow-md shadow-[#00F5D4]/40'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Nearby</span>
              </button>

              <button
                onClick={() => setActiveScreen('plan')}
                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  activeScreen === 'plan'
                    ? 'bg-[#00F5D4] text-black font-black shadow-md shadow-[#00F5D4]/40'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Plans</span>
              </button>

              <button
                onClick={() => setActiveScreen('community')}
                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  activeScreen === 'community'
                    ? 'bg-[#00F5D4] text-black font-black shadow-md shadow-[#00F5D4]/40'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Circles</span>
              </button>

              <button
                onClick={() => setActiveScreen('chats')}
                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  activeScreen === 'chats'
                    ? 'bg-[#00F5D4] text-black font-black shadow-md shadow-[#00F5D4]/40'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chats</span>
              </button>
            </div>

            {/* Glowing Backdrop Frame */}
            <div className="relative w-full max-w-[320px] sm:max-w-[340px] aspect-[9/19.5] rounded-[48px] p-3 bg-gradient-to-b from-[#2B2D3D] via-[#10111A] to-[#08080C] shadow-2xl shadow-[#914BF1]/25 border-2 border-white/[0.12] transition-all">
              
              {/* Phone Inner Bezel & Real Clean Screenshot Screen */}
              <div className="relative w-full h-full rounded-[38px] bg-black overflow-hidden flex flex-col justify-between border border-white/10 group">
                
                {/* Dynamic Island Notch */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-40 flex items-center justify-between px-2 border border-white/10">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1A1B28]"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00F5D4] animate-pulse"></div>
                </div>

                {/* Actual App Screenshot Image (Cleaned, Zero Status Bar) */}
                <div className="relative w-full h-full overflow-hidden bg-[#0A0B12] flex items-center justify-center">
                  <img
                    key={activeScreen}
                    src={screens[activeScreen].image}
                    alt={screens[activeScreen].title}
                    className="w-full h-full object-cover object-top animate-in fade-in zoom-in-95 duration-300"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/assets/images/logo.png';
                    }}
                  />
                  {/* Subtle glass reflection overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08] pointer-events-none"></div>
                </div>

                {/* In-Screen Floating Telemetry Pill */}
                <div className="absolute bottom-3 left-3 right-3 z-30 bg-[#0E0F18]/90 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 flex items-center justify-between shadow-lg">
                  <div className="text-left">
                    <p className="text-[10px] font-bold text-white uppercase font-mono">{screens[activeScreen].title}</p>
                    <p className="text-[8px] text-gray-400 font-mono truncate max-w-[170px]">{screens[activeScreen].tag}</p>
                  </div>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#00F5D4]/15 text-[#00F5D4] border border-[#00F5D4]/30">
                    {screens[activeScreen].pill}
                  </span>
                </div>

              </div>
            </div>

            {/* Floating Sleek Badge */}
            <div className="hidden sm:flex absolute -bottom-5 -left-8 bg-[#10111B]/95 backdrop-blur-xl p-3.5 rounded-2xl border border-white/[0.08] shadow-2xl items-center gap-3 animate-float">
              <div className="w-9 h-9 rounded-xl bg-[#00F5D4]/10 border border-[#00F5D4]/30 flex items-center justify-center text-[#00F5D4]">
                <Zap className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-mono uppercase text-gray-400">Authentic UI</p>
                <p className="text-xs font-bold text-white">Genuine LOCA App Interface</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
