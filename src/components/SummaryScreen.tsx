'use client';
import { Cat, SwipeResult } from '@/types/cat';
import { RefreshCcw } from 'lucide-react';

interface SummaryScreenProps {
  results: SwipeResult[];
  onPlayAgain: () => void;
}

export function SummaryScreen({ results, onPlayAgain }: SummaryScreenProps) {
  const liked = results.filter(r => r.direction === 'right');
  const dislikedCount = results.length - liked.length;

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto px-6 py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-black text-[#3D2B1F] mb-2 tracking-tight">Cuteness Report</h1>
        <p className="text-[#8B6F5E] font-medium">You found {liked.length} new best friends!</p>
      </div>

      {/* Score Cards */}
      <div className="grid grid-cols-2 gap-4 w-full mb-10">
        <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-6 text-center border border-white">
          <span className="block text-4xl mb-1">❤️</span>
          <span className="text-2xl font-bold text-emerald-600">{liked.length}</span>
          <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">Matches</p>
        </div>
        <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-6 text-center border border-white">
          <span className="block text-4xl mb-1">😿</span>
          <span className="text-2xl font-bold text-rose-400">{dislikedCount}</span>
          <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">Passed</p>
        </div>
      </div>

      {/* Liked cats grid */}
      <div className="w-full">
        <h2 className="text-sm font-bold uppercase tracking-widest text-[#8B6F5E] mb-4 ml-1">Your Favorites</h2>
        {liked.length > 0 ? (
          <div className="grid grid-cols-3 gap-4 mb-12">
            {liked.map(r => (
              <div key={r.cat._id} className="relative group aspect-square rounded-2xl overflow-hidden shadow-md border-4 border-white hover:rotate-3 transition-transform">
                <img
                  src={r.cat.url}
                  alt="liked cat"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/30 border-2 border-dashed border-[#E8D8C4] rounded-3xl p-10 text-center mb-12">
            <p className="text-[#8B6F5E] italic">No matches this time...</p>
          </div>
        )}
      </div>

      {/* Play again button */}
      <button
        onClick={onPlayAgain}
        className="group flex items-center justify-center gap-3 w-full py-5 rounded-full bg-[#3D2B1F] text-white font-bold text-lg hover:bg-[#2D1F16] transition-all shadow-xl active:scale-95"
      >
        <RefreshCcw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
        Play Again
      </button>
    </div>
  );
}