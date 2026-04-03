'use client';

import { useState } from 'react';
import { useCats } from '@/hooks/useCats';
import { CardStack } from '@/components/CardStack';
import { SwipeButtons } from '@/components/SwipeButtons';
import { SummaryScreen } from '@/components/SummaryScreen';
import { SwipeResult } from '@/types/cat';

export default function Home() {
  const { cats, loading, error } = useCats(10);
  const [results, setResults] = useState<SwipeResult[]>([]);
  const [isDone, setIsDone] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Called when user swipes the card
  const handleSwipe = (direction: 'left' | 'right') => {
    const currentCat = cats[currentIndex];
    const newResults = [...results, { cat: currentCat, direction }];
    setResults(newResults);

    if (currentIndex + 1 >= cats.length) {
      setIsDone(true); // all cats done → show summary
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  // Called by SwipeButtons — just triggers handleSwipe with a direction
  const handleLike = () => handleSwipe('right');
  const handleDislike = () => handleSwipe('left');

  // Reset everything for play again
  const handlePlayAgain = () => {
    setResults([]);
    setIsDone(false);
    setCurrentIndex(0);
  };

  // ── LOADING STATE ───────────────────────────────────────
  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#F5ECD7]">
        <p className="text-[#8B6F5E] text-lg">Finding cats for you... 🐱</p>
      </main>
    );
  }

  // ── ERROR STATE ─────────────────────────────────────────
  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#F5ECD7]">
        <p className="text-[#D9695F] text-lg">{error}</p>
      </main>
    );
  }

  // ── SUMMARY SCREEN ──────────────────────────────────────
  if (isDone) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#F5ECD7] py-12">
        <SummaryScreen results={results} onPlayAgain={handlePlayAgain} />
      </main>
    );
  }

  // ── MAIN SWIPE SCREEN ───────────────────────────────────
  return (
    <main className="min-h-screen bg-[#F5ECD7] flex flex-col items-center justify-center py-8 gap-6">
      
      <div className="flex flex-col items-center gap-1">
        <h1 className="text-2xl font-bold text-[#3D2B1F]">🐱 MyFavouriteKitty</h1>
        <p className="text-sm text-[#8B6F5E]">{cats.length - currentIndex} cats remaining</p>
      </div>

      <CardStack
        cats={cats}
        currentIndex={currentIndex}
        onSwipe={handleSwipe}
      />

      <SwipeButtons onDislike={handleDislike} onLike={handleLike} />

    </main>
  );
}