import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Copy, Sparkles, Shield, Users } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function WaitlistSection() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setJoined(true);
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.7 }
      });
    } catch (err) {}
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="waitlist" className="py-24 relative bg-[#08080C] overflow-hidden">
      
      {/* Background glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-[#914BF1]/25 via-[#DFFE00]/10 to-transparent rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl bg-gradient-to-b from-[#181A2A] to-[#0E0F1A] border-2 border-[#914BF1]/40 p-8 sm:p-14 text-center shadow-2xl shadow-[#914BF1]/30 overflow-hidden">
          
          {/* Top Banner */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#914BF1]/30 border border-[#914BF1]/50 text-[#DFFE00] text-xs font-mono uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>JOIN THE BATCH #2 KINGSTON BETA</span>
          </div>

          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white max-w-2xl mx-auto leading-tight">
            BE FIRST TO ACCESS <br />
            <span className="text-gradient">THE LIVE NETWORK.</span>
          </h2>

          <p className="mt-4 text-gray-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            We are opening rolling beta access for Queen's University students and early Kingston adopters. Reserve your handle and receive test builds directly to TestFlight and Android.
          </p>

          {/* Form or Success State */}
          <div className="mt-10 max-w-md mx-auto">
            {joined ? (
              <div className="p-6 rounded-2xl bg-[#12131F] border border-[#00F5D4] text-center space-y-3 animate-in zoom-in-95">
                <div className="w-12 h-12 rounded-full bg-[#00F5D4]/20 border border-[#00F5D4] flex items-center justify-center mx-auto text-[#00F5D4]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-white">You're on the list!</h3>
                <p className="text-xs text-gray-300 font-mono">
                  Queue confirmation sent to <span className="text-[#00F5D4]">{email}</span>. Check your inbox for TestFlight and beta onboarding instructions.
                </p>

                {/* Share Link button */}
                <div className="pt-2">
                  <button
                    onClick={handleCopyLink}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-mono flex items-center justify-center gap-2 mx-auto transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#DFFE00]" />
                    <span>{copied ? 'Link Copied to Clipboard!' : 'Share Loco with Friends'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your student or personal email..."
                  className="flex-1 px-5 py-4 rounded-xl bg-[#090A12] border border-white/20 text-white placeholder-gray-500 text-sm focus:border-[#914BF1] focus:ring-2 focus:ring-[#914BF1]/50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-7 py-4 rounded-xl bg-[#DFFE00] hover:bg-[#cbf000] text-black font-display font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#DFFE00]/20"
                >
                  <span>Request Access</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Trust telemetries */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-gray-400">
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#00F5D4]" /> Zero Spam • Private Data
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#914BF1]" /> Rollout for Queen's Campus
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
