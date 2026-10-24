import React from 'react';
import { ArrowUp, Heart, Terminal } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050608] border-t border-white/[0.08] pt-16 pb-12 text-gray-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/[0.08]">
          
          {/* Col 1: Brand & Bio */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#914BF1] p-1 flex items-center justify-center">
                <img 
                  src="/assets/Logo/Loca1.png" 
                  alt="LOCA App Logo" 
                  className="w-full h-full object-contain"
                  onError={(e) => { e.target.src = '/assets/images/logo.png'; }}
                />
              </div>
              <span className="font-display font-black text-xl text-white tracking-tight">LOCA <span className="font-medium text-base text-white/80">App</span></span>
            </div>

            <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
              The real-time location network engineered to reconnect people in physical spaces. Designed, engineered, and maintained by Lore Chiepe.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/Lchiepe/Location-based-social-planning-app"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                aria-label="GitHub Repository"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/Lchiepe"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                aria-label="Lore Chiepe GitHub Profile"
              >
                <Terminal className="w-4 h-4 text-[#00F5D4]" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3 font-mono">
            <p className="text-xs uppercase font-bold text-white tracking-wider">Navigation</p>
            <ul className="space-y-2 text-xs">
              <li><a href="#showcase" className="hover:text-[#00F5D4] transition-colors">App Interface</a></li>
              <li><a href="#features" className="hover:text-[#00F5D4] transition-colors">Core Systems</a></li>
              <li><a href="#reviews" className="hover:text-[#00F5D4] transition-colors">User Testimonials</a></li>
              <li><a href="#creator" className="hover:text-[#00F5D4] transition-colors">Founder Story</a></li>
              <li><a href="#waitlist" className="hover:text-[#00F5D4] transition-colors">Early Access</a></li>
            </ul>
          </div>

          {/* Col 3: Status & Telemetry */}
          <div className="space-y-3 font-mono">
            <p className="text-xs uppercase font-bold text-white tracking-wider">Telemetry</p>
            <div className="p-3.5 rounded-xl bg-[#0B0C14] border border-white/[0.06] space-y-2 text-[11px]">
              <div className="flex items-center justify-between">
                <span>RADAR ENGINE:</span>
                <span className="text-[#00F5D4]">NOMINAL</span>
              </div>
              <div className="flex items-center justify-between">
                <span>PROXIMITY GRID:</span>
                <span className="text-[#00F5D4]">ACTIVE</span>
              </div>
              <div className="flex items-center justify-between">
                <span>BUILD:</span>
                <span className="text-gray-400">v1.2.0-PROD</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Credits & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} LOCA App. Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#00F5D4] fill-[#00F5D4]" />
            <span>by Lore Chiepe.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-gray-400">WCAG 2.1 AA Compliant</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-gray-300 hover:text-[#00F5D4] transition-colors"
            >
              <span>TOP OF PAGE</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
