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

export default function App() {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('loca_app_user_reviews');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {}
    return [];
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
