import React from 'react';
import { Award, GraduationCap, Heart, Code2, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function CreatorStory() {
  return (
    <section id="creator" className="py-24 relative bg-[#090A10] border-b border-white/10 overflow-hidden">
      
      {/* Background accents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-panel rounded-3xl p-8 sm:p-12 lg:p-16 border border-white/10 relative overflow-hidden">
          
          {/* Subtle glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#914BF1]/15 rounded-full blur-[120px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Creator Profile & Identity (Lando-style editorial portrait card) */}
            <div className="lg:col-span-5 flex flex-col items-center sm:items-start text-center sm:text-left">
              
              <div className="relative group">
                <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-3xl bg-gradient-to-br from-[#914BF1] to-[#3B1270] p-1 shadow-2xl shadow-[#914BF1]/30">
                  <div className="w-full h-full rounded-[22px] bg-[#12131F] overflow-hidden flex flex-col items-center justify-center relative">
                    <img 
                      src="/assets/Logo/Loca4.png" 
                      alt="Lore Chiepe — Founder & Developer" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/assets/Logo/Loca1.png';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                      <div>
                        <p className="text-white font-display font-black text-lg">Lore Chiepe</p>
                        <p className="text-[#DFFE00] font-mono text-[11px]">FOUNDER & SOLO ENGINEER</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Achievement Badge */}
                <div className="absolute -bottom-4 -right-4 bg-[#181928] border border-white/15 px-3.5 py-2 rounded-xl shadow-xl flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#DFFE00]" />
                  <span className="text-xs font-mono font-bold text-white">Queen's CS '26</span>
                </div>
              </div>

              {/* Badges */}
              <div className="mt-8 flex flex-wrap gap-2 justify-center sm:justify-start">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#DFFE00]" />
                  Full Scholarship Scholar
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300 flex items-center gap-1.5">
                  📍 Botswana ➔ Canada
                </span>
              </div>

              {/* Social links */}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href="https://github.com/Lchiepe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-mono flex items-center gap-2 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="w-3 h-3 text-gray-400" />
                </a>

                <a
                  href="https://github.com/Lchiepe/Location-based-social-planning-app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#914BF1]/20 hover:bg-[#914BF1]/30 border border-[#914BF1]/40 text-[#C084FC] text-xs font-mono flex items-center gap-2 transition-colors"
                >
                  <Code2 className="w-4 h-4" />
                  <span>App Source Code</span>
                  <ArrowUpRight className="w-3 h-3 text-[#DFFE00]" />
                </a>
              </div>

            </div>

            {/* Right: The Creator Manifesto / Story */}
            <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#914BF1]/20 border border-[#914BF1]/30 text-[#C084FC] text-xs font-mono uppercase w-fit">
                <Heart className="w-3 h-3 text-[#FF3366] fill-[#FF3366]" />
                <span>MEET THE CREATOR</span>
              </div>

              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white leading-tight">
                "WE ARE MORE CONNECTED ONLINE THAN EVER, <span className="text-gradient">YET REAL-WORLD CONNECTION IS FADING."</span>
              </h2>

              <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed font-normal">
                <p>
                  Hi, I'm <strong className="text-white">Lore Chiepe</strong>. I am a third-year Computer Science (Software Design) student at Queen’s University, originally from Botswana, studying on a full academic scholarship.
                </p>
                <p>
                  As a student, I noticed that social apps had become algorithmic echo chambers—trapping us in endless feeds instead of encouraging us to experience our surroundings. Whether it’s discovering spontaneous campus events, meeting classmates nearby, or finding local hangouts, real-time physical social experiences were missing.
                </p>
                <p>
                  I created <strong className="text-white font-semibold">LOCO</strong> as an indie solo project to bridge the gap between digital interaction and real-world connection. Integrating location services, real-time databases, and interactive maps has been a deep technical challenge—and seeing fellow students use it to coordinate their lives is what drives this dream forward.
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs font-mono text-gray-400">
                <span>TECH STACK: FLUTTER • DART • GOOGLE MAPS API • FIREBASE</span>
                <span className="text-[#DFFE00]">● OPEN TRANSPARENT DEVELOPMENT</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
