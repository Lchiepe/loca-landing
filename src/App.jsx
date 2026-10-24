import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import AppInterfaceShowcase from './components/AppInterfaceShowcase';
import FeaturesSection from './components/FeaturesSection';
import ReviewsSection from './components/ReviewsSection';
import CreatorStory from './components/CreatorStory';
import WaitlistSection from './components/WaitlistSection';
import Footer from './components/Footer';
import ReviewModal from './components/ReviewModal';

const INITIAL_REVIEWS = [
  {
    id: 1,
    name: 'Sarah Lin',
    affiliation: 'Early Beta Tester',
    rating: 5,
    comment: "The MyMap feature is an absolute game-changer. Instead of 20 unread group chat messages asking where everyone is hanging out, I just check the live radar. Zero noise, pure utility.",
    date: '2 days ago',
    verified: true,
    avatar: '/assets/images/avatar-1.png'
  },
  {
    id: 2,
    name: 'Marcus Thorne',
    affiliation: 'Urban Explorer',
    rating: 5,
    comment: 'LOCA App is what social media was always supposed to be before engagement algorithms ruined it. You actually discover what is happening around your block and city in real time.',
    date: '3 days ago',
    verified: true,
    avatar: '/assets/images/avatar-2.png'
  },
  {
    id: 3,
    name: 'Priya Patel',
    affiliation: 'Student Explorer',
    rating: 5,
    comment: 'The proximity radar is brilliant. I get alerts about nearby campus tech talks and gatherings without wading through algorithmic rage-bait. The violet and teal aesthetic is so sleek.',
    date: '1 week ago',
    verified: true,
    avatar: '/assets/images/avatar-3.png'
  },
  {
    id: 4,
    name: 'Jordan Bell',
    affiliation: 'Software Designer',
    rating: 5,
    comment: 'Dropping a pin for our study group takes literally 2 taps. The real-time proximity tracking is snappy and doesn\'t drain battery. Massive respect to Lore for building this solo!',
    date: '1 week ago',
    verified: true,
    avatar: '/assets/images/avatar-4.png'
  },
  {
    id: 5,
    name: 'Elena Rostova',
    affiliation: 'Beta Tester',
    rating: 5,
    comment: 'Finally a social app that encourages people to leave the house. The LOCA App in-app chat with location integration is super smooth on Android.',
    date: '2 weeks ago',
    verified: true,
    avatar: '/assets/images/avatar-5.png'
  }
];

export default function App() {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('loca_app_user_reviews');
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
      const saved = localStorage.getItem('loca_app_user_reviews');
      const existing = saved ? JSON.parse(saved) : [];
      localStorage.setItem('loca_app_user_reviews', JSON.stringify([newReview, ...existing]));
    } catch (e) {}
  };

  return (
    <div className="min-h-screen bg-[#07080B] text-[#F3F4F6] selection:bg-[#00F5D4] selection:text-black font-sans">
      {/* Accessible skip link */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[#00F5D4] text-black font-bold rounded-lg shadow-xl font-mono text-xs uppercase"
      >
        Skip to main content
      </a>

      {/* Top Fixed Header */}
      <Navbar onOpenReviewModal={() => setIsReviewModalOpen(true)} />

      {/* Main Content Landmark */}
      <main id="main-content">
        <Hero onOpenReviewModal={() => setIsReviewModalOpen(true)} />
        <MarqueeTicker />
        <AppInterfaceShowcase />
        <FeaturesSection />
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
