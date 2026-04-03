'use client';
import { X, Heart } from 'lucide-react';

interface SwipeButtonsProps {
  onDislike: () => void;
  onLike: () => void;
}

export function SwipeButtons({ onDislike, onLike }: SwipeButtonsProps) {
  return (
    <div className="flex gap-6 items-center justify-center mt-12">
      {/* Dislike Button */}
      <button
        onClick={onDislike}
        className="group w-14 h-14 rounded-full bg-white flex items-center justify-center text-rose-500 shadow-lg shadow-rose-200/50 hover:bg-rose-500 hover:text-white transition-all active:scale-90 border border-rose-100"
      >
        <X size={28} strokeWidth={3} className="group-hover:rotate-90 transition-transform" />
      </button>

      {/* Like Button */}
      <button
        onClick={onLike}
        className="group w-18 h-18 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-xl shadow-emerald-200 hover:bg-emerald-600 hover:scale-110 transition-all active:scale-95"
      >
        <Heart size={32} fill="currentColor" strokeWidth={0} className="group-hover:scale-110 transition-transform" />
      </button>
    </div>
  );
}