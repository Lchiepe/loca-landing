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
        colors: ['#00F5D4', '#914BF1', '#FFFFFF'],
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
    <section id="waitlist" className="py-24 relative bg-[#07080B] overflow-hidden">
      
      {/* Background glow orb with teal & violet */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-[#914BF1]/20 via-[#00F5D4]/10 to-transparent rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl bg-gradient-to-b from-[#131422] to-[#0A0B12] border border-[#00F5D4]/30 p-8 sm:p-14 text-center shadow-2xl shadow-[#00F5D4]/10 overflow-hidden">
          
          {/* Top Banner */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00F5D4]/10 border border-[#00F5D4]/30 text-[#00F5D4] text-xs font-mono uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>JOIN THE UPCOMING RELEASE ROSTER</span>
          </div>

          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white max-w-2xl mx-auto leading-tight">
            BE FIRST TO ACCESS <br />
            <span className="text-teal-gradient">THE LIVE NETWORK.</span>
          </h2>

          <p className="mt-4 text-gray-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Reserve your handle and receive early test builds directly to TestFlight and Android before the global public launch.
          </p>

          {/* Form or Success State */}
          <div className="mt-10 max-w-md mx-auto">
            {joined ? (
              <div className="p-6 rounded-2xl bg-[#0D0E18] border border-[#00F5D4] text-center space-y-3 animate-in zoom-in-95">
                <div className="w-12 h-12 rounded-full bg-[#00F5D4]/20 border border-[#00F5D4] flex items-center justify-center mx-auto text-[#00F5D4]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-white">You're on the list!</h3>
                <p className="text-xs text-gray-300 font-mono">
                  Queue confirmation logged for <span className="text-[#00F5D4]">{email}</span>. You will receive an onboarding invite link shortly.
                </p>

                {/* Share Link button */}
                <div className="pt-2">
                  <button
                    onClick={handleCopyLink}
                    className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/10 text-white text-xs font-mono flex items-center justify-center gap-2 mx-auto transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#00F5D4]" />
                    <span>{copied ? 'Link Copied to Clipboard!' : 'Share LOCA App with Friends'}</span>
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
                  placeholder="Enter your email address..."
                  className="flex-1 px-5 py-4 rounded-xl bg-[#080910] border border-white/[0.12] text-white placeholder-gray-500 text-sm focus:border-[#00F5D4] focus:ring-1 focus:ring-[#00F5D4] focus:outline-none font-mono"
                />
                <button
                  type="submit"
                  className="px-7 py-4 rounded-xl bg-[#00F5D4] hover:bg-[#00daba] text-black font-display font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#00F5D4]/20 border border-white/20"
                >
                  <span>Request Access</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Trust telemetries */}
          <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-gray-400">
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#00F5D4]" /> Zero Tracking • Private Data
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#914BF1]" /> Native iOS & Android
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
