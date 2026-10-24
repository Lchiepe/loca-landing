import React, { useState } from 'react';
import { Star, ShieldCheck, MessageSquarePlus, MessageCircle, Sparkles } from 'lucide-react';

export default function ReviewsSection({ reviews, onOpenReviewModal }) {
  const hasReviews = reviews && reviews.length > 0;
  const avgRating = hasReviews 
    ? (reviews.reduce((acc, r) => acc + (r.rating || 5), 0) / reviews.length).toFixed(1)
    : null;

  return (
    <section id="reviews" className="py-24 relative bg-[#07080B] border-b border-white/[0.08]">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#00F5D4]/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header & Rating Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00F5D4]/10 border border-[#00F5D4]/30 text-[#00F5D4] text-xs font-mono uppercase mb-4">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>COMMUNITY REVIEWS & FEEDBACK</span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-tight">
              COMMUNITY FEEDBACK & <br />
              <span className="text-teal-gradient">TESTER REVIEWS.</span>
            </h2>
            <p className="mt-4 text-gray-400 text-sm sm:text-base max-w-xl">
              Authentic reactions from our early testers and community members. Test the build, submit your review, or request features directly.
            </p>
          </div>

          {/* Action Box */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {hasReviews ? (
              <div className="glass-panel p-5 rounded-2xl border border-white/[0.08] flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-[#00F5D4] mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#00F5D4]" />
                    ))}
                  </div>
                  <p className="text-[11px] font-mono text-gray-400">COMMUNITY AVERAGE ({reviews.length} REVIEWS)</p>
                </div>
                <div className="text-right">
                  <span className="font-display font-black text-4xl text-white">{avgRating}</span>
                  <span className="text-xs text-gray-400 font-mono"> / 5.0</span>
                </div>
              </div>
            ) : null}

            <button
              onClick={onOpenReviewModal}
              className="w-full py-4 px-5 rounded-xl bg-gradient-to-r from-[#914BF1] to-[#7928CA] hover:from-[#8233E8] hover:to-[#6B21A8] text-white font-mono font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#914BF1]/25 flex items-center justify-center gap-2 transition-all border border-white/10"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#00F5D4]" />
              <span>Leave A Review</span>
            </button>
          </div>
        </div>

        {/* Reviews Feed or Empty State */}
        {hasReviews ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 relative group"
              >
                {/* Star Rating & Date */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(review.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-[#00F5D4] fill-[#00F5D4]" />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono text-gray-500">
                      {review.date || 'Recently'}
                    </span>
                  </div>

                  {/* Review Body */}
                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed italic mb-6">
                    "{review.comment}"
                  </p>
                </div>

                {/* Author Footer */}
                <div className="pt-4 border-t border-white/[0.08] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#914BF1]/20 border border-[#00F5D4]/40 flex items-center justify-center font-bold text-xs text-[#00F5D4]">
                    {review.name ? review.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-bold text-white truncate">{review.name}</p>
                      {review.verified && (
                        <ShieldCheck className="w-3.5 h-3.5 text-[#00F5D4] flex-shrink-0" title="Community Tester" />
                      )}
                    </div>
                    <p className="text-[10px] font-mono text-gray-400 truncate">{review.affiliation || 'Tester'}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          /* Sleek Empty State: Zero Fake Reviews */
          <div className="glass-panel rounded-3xl p-10 sm:p-14 text-center border border-white/[0.08] max-w-2xl mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-[#00F5D4]/10 border border-[#00F5D4]/30 flex items-center justify-center mx-auto mb-5 text-[#00F5D4]">
              <MessageCircle className="w-7 h-7" />
            </div>
            <h3 className="font-display font-extrabold text-2xl text-white tracking-tight">
              Be the First to Review LOCA App
            </h3>
            <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto leading-relaxed">
              We don't publish simulated or fake reviews. If you are an early tester, share your honest feedback on the proximity radar, event creation, and chat experience.
            </p>
            <div className="mt-6">
              <button
                onClick={onOpenReviewModal}
                className="px-6 py-3.5 rounded-xl bg-[#00F5D4] hover:bg-[#00daba] text-black font-display font-black text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2 shadow-lg shadow-[#00F5D4]/20"
              >
                <Sparkles className="w-4 h-4" />
                <span>Write First Review</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
