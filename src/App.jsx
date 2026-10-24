import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import FeaturesSection from './components/FeaturesSection';
import InteractiveMapDemo from './components/InteractiveMapDemo';
import ReviewsSection from './components/ReviewsSection';
import CreatorStory from './components/CreatorStory';
import WaitlistSection from './components/WaitlistSection';
import Footer from './components/Footer';
import ReviewModal from './components/ReviewModal';

const INITIAL_REVIEWS = [
  {
    id: 1,
    name: 'Sarah Lin',
    affiliation: "Queen's CS '25",
    rating: 5,
    comment: "The MyMap feature is an absolute game-changer for campus life. Instead of 20 unread WhatsApp messages asking who's at Stauffer Library, I just check the live radar. Zero noise, pure utility.",
    date: '2 days ago',
    verified: true,
    avatar: '/assets/images/avatar-1.png'
  },
  {
    id: 2,
    name: 'Marcus Thorne',
    affiliation: 'Kingston Local Explorer',
    rating: 5,
    comment: 'Loco is what social media was always supposed to be before engagement algorithms ruined it. You actually discover what is happening on Princess St and down by the waterfront right now.',
    date: '3 days ago',
    verified: true,
    avatar: '/assets/images/avatar-2.png'
  },
  {
    id: 3,
    name: 'Priya K.',
    affiliation: "Queen's Student",
    rating: 5,
    comment: 'The hyperlocal news filter is brilliant. I get alerts about Queen’s campus events and tech talks without wading through algorithmic rage-bait. The violet and dark aesthetic is so clean.',
    date: '1 week ago',
    verified: true,
    avatar: '/assets/images/avatar-3.png'
  },
  {
    id: 4,
    name: 'Jordan Bell',
    affiliation: 'CS / Software Cohort',
    rating: 5,
    comment: 'Dropping a pin for our midterm study group took literally 2 taps. The real-time proximity tracking is snappy and doesn\'t drain your battery. Massive respect to Lore for building this solo!',
    date: '1 week ago',
    verified: true,
    avatar: '/assets/images/avatar-4.png'
  },
  {
    id: 5,
    name: 'Elena Rostova',
    affiliation: 'Beta Tester',
    rating: 5,
    comment: 'Finally a social app that encourages people to leave the house. Looking forward to the full public release on iOS and Android!',
    date: '2 weeks ago',
    verified: true,
    avatar: '/assets/images/avatar-5.png'
  }
];

export default function App() {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('loco_user_reviews');
      if (saved) {
        const parsed = JSON.parse(saved);
        return [...parsed, ...INITIAL_REVIEWS];
      }
    } catch (e) {}
    return INITIAL_REVIEWS;
  });

  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  const handleAddReview = (newReview) => {
    setReviews(prev => [newReview, ...prev]);
    try {
      const saved = localStorage.getItem('loco_user_reviews');
      const existing = saved ? JSON.parse(saved) : [];
      localStorage.setItem('loco_user_reviews', JSON.stringify([newReview, ...existing]));
    } catch (e) {}
  };

  return (
    <div className="min-h-screen bg-[#08080C] text-[#F3F4F6] selection:bg-[#914BF1] selection:text-white">
      {/* Accessible skip link */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[#DFFE00] text-black font-bold rounded-lg shadow-xl"
      >
        Skip to main content
      </a>

      {/* Top Fixed Header */}
      <Navbar onOpenReviewModal={() => setIsReviewModalOpen(true)} />

      {/* Main Content Landmark */}
      <main id="main-content">
        <Hero onOpenReviewModal={() => setIsReviewModalOpen(true)} />
        <MarqueeTicker />
        <FeaturesSection />
        <InteractiveMapDemo />
        <ReviewsSection 
          reviews={reviews} 
          onOpenReviewModal={() => setIsReviewModalOpen(true)} 
        />
        <CreatorStory />
        <WaitlistSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Review & Feedback Modal */}
      <ReviewModal 
        isOpen={isReviewModalOpen} 
        onClose={() => setIsReviewModalOpen(false)}
        onAddReview={handleAddReview}
      />
    </div>
  );
}
