import React, { useState, useEffect } from 'react';
import { Star, Menu, X, ArrowUpRight, Radio } from 'lucide-react';

export default function Navbar({ onOpenReviewModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#07080B]/90 backdrop-blur-xl border-b border-white/[0.08] py-3.5 shadow-2xl' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand & Telemetry Badge */}
        <div className="flex items-center gap-4">
          <a href="#" className="flex items-center gap-3 group focus:outline-none" aria-label="LOCA App Home">
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#914BF1] to-[#12072B] p-0.5 shadow-md shadow-[#914BF1]/30 transition-transform group-hover:scale-105">
              <img 
                src="/assets/Logo/Loca1.png" 
                alt="LOCA App Logo" 
                className="w-full h-full object-contain rounded-[10px]"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/assets/images/logo.png';
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xl tracking-tight text-white flex items-center gap-1.5">
                LOCA <span className="text-white/80 font-medium text-base">App</span>
                <span className="text-[9px] uppercase font-mono tracking-widest px-2 py-0.5 rounded-full bg-[#00F5D4]/10 text-[#00F5D4] border border-[#00F5D4]/30 ml-1">
                  RADAR LIVE
                </span>
              </span>
            </div>
          </a>

          {/* Live Status Pill */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-[#11121C]/80 border border-white/[0.08] text-[11px] text-gray-300 font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F5D4] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F5D4]"></span>
            </span>
            <span className="tracking-wide">PROXIMITY ENGINE: ONLINE</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-wider font-mono text-gray-300">
          <a href="#showcase" className="hover:text-[#00F5D4] transition-colors">App Interface</a>
          <a href="#features" className="hover:text-[#00F5D4] transition-colors">Core Systems</a>
          <a href="#reviews" className="hover:text-[#00F5D4] transition-colors flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-[#00F5D4] fill-[#00F5D4]" />
            Reviews
          </a>
          <a href="#creator" className="hover:text-[#00F5D4] transition-colors">About Lore</a>
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenReviewModal}
            className="px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider text-gray-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-[#00F5D4]/40 transition-all flex items-center gap-2"
          >
            <Star className="w-3.5 h-3.5 text-[#00F5D4]" />
            <span>Drop Review</span>
          </button>
          
          <a
            href="#waitlist"
            className="relative group px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#914BF1] to-[#7928CA] hover:from-[#8233E8] hover:to-[#6B21A8] text-white shadow-lg shadow-[#914BF1]/25 hover:shadow-[#914BF1]/40 transition-all flex items-center gap-1.5 border border-white/10"
          >
            <span>Get Early Access</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#00F5D4]" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0B12] border-b border-white/10 px-4 pt-4 pb-6 space-y-4 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-gray-300">
            <span className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse"></span>
            <span>PROXIMITY RADAR: ONLINE</span>
          </div>
          <div className="flex flex-col space-y-3 font-mono text-gray-300 text-xs uppercase tracking-wider">
            <a 
              href="#showcase" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-white/5 hover:text-[#00F5D4] transition-colors"
            >
              App Interface
            </a>
            <a 
              href="#features" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-white/5 hover:text-[#00F5D4] transition-colors"
            >
              Core Systems
            </a>
            <a 
              href="#reviews" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-white/5 hover:text-[#00F5D4] transition-colors flex items-center justify-between"
            >
              <span>User Reviews</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#00F5D4]/15 text-[#00F5D4]">4.9 ★</span>
            </a>
            <a 
              href="#creator" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-white/5 hover:text-[#00F5D4] transition-colors"
            >
              About The Creator
            </a>
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReviewModal();
              }}
              className="w-full py-3 rounded-lg text-xs font-mono uppercase tracking-wider text-center bg-white/[0.06] hover:bg-white/10 text-white border border-white/10 flex items-center justify-center gap-2"
            >
              <Star className="w-4 h-4 text-[#00F5D4]" />
              Leave LOCA App Review
            </button>
            <a
              href="#waitlist"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-center bg-[#914BF1] text-white shadow-lg shadow-[#914BF1]/30 font-mono"
            >
              Join Early Access
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
