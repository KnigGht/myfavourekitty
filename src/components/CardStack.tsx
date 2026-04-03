'use client';
import { Cat } from '@/types/cat';
import { SwipeCard } from './SwipeCard';

interface CardStackProps {
  cats: Cat[];
  currentIndex: number;
  onSwipe: (direction: 'left' | 'right') => void;
}

export function CardStack({ cats, currentIndex, onSwipe }: CardStackProps) {
  const currentCat = cats[currentIndex];

  return (
    <div className="relative flex items-center justify-center w-full h-[500px]">
      {/* Background Deck */}
      {cats.slice(currentIndex + 1, currentIndex + 3).map((cat, i) => (
        <div
          key={`bg-${cat._id}`}
          className="absolute w-[320px] sm:w-[350px] aspect-[4/5] shadow-2xl rounded-sm"
          style={{
            zIndex: 10 - i,
            backgroundColor: '#ffffff', 
            transform: `translateY(${(i + 1) * 12}px) scale(${1 - (i + 1) * 0.05}) rotate(${i % 2 === 0 ? 1 : -1}deg)`,
            opacity: 1, 
          }}
        >
            <div className="m-4 aspect-square bg-gray-50" />
        </div>
      ))}

      {/* Active card */}
      <div className="z-20">
        {currentCat && (
          <SwipeCard
            key={currentCat._id}
            imageUrl={currentCat.url}
            name={currentCat.name || "Cat"}
            description={currentCat.description || "..."}
            onSwipe={onSwipe}
          />
        )}
      </div>
    </div>
  );
}