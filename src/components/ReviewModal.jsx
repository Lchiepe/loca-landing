import React, { useState } from 'react';
import { Star, X, CheckCircle, Send, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ReviewModal({ isOpen, onClose, onAddReview }) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [affiliation, setAffiliation] = useState('Beta Tester');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    setIsSubmitting(true);

    const newReview = {
      id: Date.now(),
      name: name.trim(),
      affiliation: affiliation,
      rating: rating,
      comment: comment.trim(),
      date: 'Just now',
      verified: true,
      avatar: '/assets/images/avatar-1.png'
    };

    setTimeout(() => {
      onAddReview(newReview);
      setIsSubmitting(false);
      setSubmitted(true);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          colors: ['#00F5D4', '#914BF1', '#FFFFFF'],
          origin: { y: 0.6 }
        });
      } catch (err) {}

      setTimeout(() => {
        setSubmitted(false);
        setName('');
        setComment('');
        onClose();
      }, 2200);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg rounded-3xl bg-[#0F101A] border border-white/[0.12] p-6 sm:p-8 shadow-2xl text-left overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] transition-colors"
          aria-label="Close review dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-4 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-[#00F5D4]/15 border border-[#00F5D4] flex items-center justify-center text-[#00F5D4]">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="font-display font-extrabold text-2xl text-white">Review Published!</h3>
            <p className="text-gray-300 text-sm max-w-xs font-mono">
              Thank you for testing LOCA App. Your review is now live on the public feed.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#00F5D4]/10 text-[#00F5D4] text-xs font-mono mb-2 border border-[#00F5D4]/30">
                <Sparkles className="w-3.5 h-3.5" />
                COMMUNITY FEEDBACK
              </div>
              <h3 id="modal-title" className="font-display font-extrabold text-2xl text-white tracking-tight">
                Drop Your LOCA App Review
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Help Lore shape the next generation of real-time location social apps.
              </p>
            </div>

            {/* Star Rating Selector */}
            <div>
              <label className="block text-xs font-mono text-gray-300 mb-2 uppercase">Your Rating</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 text-2xl transition-transform hover:scale-125 focus:outline-none"
                    aria-label={`${star} Stars`}
                  >
                    <Star
                      className={`w-7 h-7 ${
                        (hoverRating || rating) >= star
                          ? 'text-[#00F5D4] fill-[#00F5D4]'
                          : 'text-gray-700'
                      } transition-colors`}
                    />
                  </button>
                ))}
                <span className="ml-2 font-mono text-sm text-[#00F5D4] font-bold">
                  {rating}.0 / 5.0
                </span>
              </div>
            </div>

            {/* Name Input */}
            <div>
              <label className="block text-xs font-mono text-gray-300 mb-1.5 uppercase">Full Name or Handle</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Maya Chen"
                className="w-full px-4 py-3 rounded-xl bg-[#080910] border border-white/10 text-white placeholder-gray-500 focus:border-[#00F5D4] focus:ring-1 focus:ring-[#00F5D4] text-sm"
              />
            </div>

            {/* Affiliation / Role Selector */}
            <div>
              <label className="block text-xs font-mono text-gray-300 mb-1.5 uppercase">Who are you?</label>
              <select
                value={affiliation}
                onChange={(e) => setAffiliation(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#080910] border border-white/10 text-white text-sm focus:border-[#00F5D4] focus:ring-1 focus:ring-[#00F5D4]"
              >
                <option value="Beta Tester">Early Beta Tester</option>
                <option value="Student Explorer">Student Explorer</option>
                <option value="Software Engineer">Software Engineer / Designer</option>
                <option value="Community Organizer">Community Organizer</option>
                <option value="Early Adopter">Early Adopter</option>
              </select>
            </div>

            {/* Comment */}
            <div>
              <label className="block text-xs font-mono text-gray-300 mb-1.5 uppercase">Your Experience / Feedback</label>
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="What do you think about the real-time radar and spontaneous event pins?"
                className="w-full px-4 py-3 rounded-xl bg-[#080910] border border-white/10 text-white placeholder-gray-500 focus:border-[#00F5D4] focus:ring-1 focus:ring-[#00F5D4] text-sm"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#914BF1] to-[#7928CA] hover:from-[#8233E8] hover:to-[#6B21A8] text-white font-mono font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#914BF1]/30 flex items-center justify-center gap-2 disabled:opacity-50 transition-all border border-white/10"
              >
                {isSubmitting ? (
                  <span>Publishing Review...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#00F5D4]" />
                    <span>Publish Review to Public Wall</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
