import React, { useState } from 'react';
import { Star, ShieldCheck, MessageSquarePlus, Filter } from 'lucide-react';

export default function ReviewsSection({ reviews, onOpenReviewModal }) {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Beta Tester', 'Student Explorer', 'Early Adopter'];

  const filteredReviews = filter === 'All'
    ? reviews
    : reviews.filter(r => r.affiliation.toLowerCase().includes(filter.toLowerCase()));

  return (
    <section id="reviews" className="py-24 relative bg-[#07080B] border-b border-white/[0.08]">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#00F5D4]/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header & Rating Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00F5D4]/10 border border-[#00F5D4]/30 text-[#00F5D4] text-xs font-mono uppercase mb-4">
              <Star className="w-3.5 h-3.5 fill-[#00F5D4]" />
              <span>COMMUNITY REVIEWS & FEEDBACK</span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-tight">
              WHAT TESTERS <br />
              <span className="text-teal-gradient">ARE EXPERIENCING.</span>
            </h2>
            <p className="mt-4 text-gray-400 text-sm sm:text-base max-w-xl">
              Authentic reactions from early testers using LOCA App to find friends nearby, discover spontaneous gatherings, and navigate their cities.
            </p>
          </div>

          {/* Rating Summary Box */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
            <div className="glass-panel p-5 rounded-2xl border border-white/[0.08] flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-[#00F5D4] mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#00F5D4]" />
                  ))}
                </div>
                <p className="text-[11px] font-mono text-gray-400">AVERAGE TESTER SCORE</p>
              </div>
              <div className="text-right">
                <span className="font-display font-black text-4xl text-white">4.9</span>
                <span className="text-xs text-gray-400 font-mono"> / 5.0</span>
              </div>
            </div>

            <button
              onClick={onOpenReviewModal}
              className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#914BF1] to-[#7928CA] hover:from-[#8233E8] hover:to-[#6B21A8] text-white font-mono font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#914BF1]/25 flex items-center justify-center gap-2 transition-all border border-white/10"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#00F5D4]" />
              <span>Leave Your Review</span>
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="text-xs font-mono text-gray-400 mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-[#00F5D4]" /> Filter by:
          </span>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase transition-all ${
                filter === cat
                  ? 'bg-[#00F5D4] text-black font-extrabold shadow-md'
                  : 'bg-[#12131F] text-gray-400 hover:text-white border border-white/[0.06]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 relative group"
            >
              {/* Star Rating & Date */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-[#00F5D4] fill-[#00F5D4]" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-gray-500">
                    {review.date}
                  </span>
                </div>

                {/* Review Body */}
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed italic mb-6">
                  "{review.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-white/[0.08] flex items-center gap-3">
                <img
                  src={review.avatar || '/assets/images/avatar-1.png'}
                  alt={review.name}
                  className="w-9 h-9 rounded-full object-cover border border-[#00F5D4]/40"
                  onError={(e) => { e.target.src = '/assets/images/avatar-1.png'; }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-bold text-white truncate">{review.name}</p>
                    {review.verified && (
                      <ShieldCheck className="w-3.5 h-3.5 text-[#00F5D4] flex-shrink-0" title="Verified Tester" />
                    )}
                  </div>
                  <p className="text-[10px] font-mono text-gray-400 truncate">{review.affiliation}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
