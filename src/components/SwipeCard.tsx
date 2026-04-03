'use client';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

export const catLabels = [
  { name: "Whiskers", description: "Just another nap day..." },
  { name: "Luna", description: "I woke up like this 😌" },
  { name: "Mochi", description: "I need hygine please!" },
  { name: "Shadow", description: "Watching you from the darkness" },
  { name: "Biscuit", description: "Currently making biscuits 🍞" },
  { name: "Nala", description: "Born to be carried, not to walk" },
  { name: "Socks", description: "Aren't I cute?" },
  { name: "Pumpkin", description: "Chonky and proud of it 🎃" },
  { name: "Miso", description: "Soup? No thanks, I am the soup" },
  { name: "Cleo", description: "Queen energy only ✨" },
];

interface SwipeCardProps {
  imageUrl: string;
  name?: string;
  description?: string;
  onSwipe: (direction: 'left' | 'right') => void;
}

export function SwipeCard({ imageUrl, name, description, onSwipe }: SwipeCardProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const startPosRef = useRef({ x: 0, y: 0 });

  const handleStart = (clientX: number, clientY: number) => {
    setIsDragging(true);
    startPosRef.current = { x: clientX, y: clientY };
  };

  const handleEnd = (currentX: number) => {
    const threshold = 120;
    if (Math.abs(currentX) > threshold) {
      const direction = currentX > 0 ? 'right' : 'left';
      setIsExiting(true);
      setPosition({ x: currentX > 0 ? 1000 : -1000, y: 0 });
      setTimeout(() => {
        onSwipe(direction);
        setPosition({ x: 0, y: 0 });
        setIsExiting(false);
      }, 300);
    } else {
      setPosition({ x: 0, y: 0 });
    }
    setIsDragging(false);
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      setPosition({
        x: e.clientX - startPosRef.current.x,
        y: e.clientY - startPosRef.current.y,
      });
    };
    const onMouseUp = (e: MouseEvent) => {
      if (!isDragging) return;
      handleEnd(e.clientX - startPosRef.current.x);
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [isDragging]);

  const rotation = position.x * 0.1;
  const likeOpacity = Math.max(0, Math.min(1, position.x / 100));
  const nopeOpacity = Math.max(0, Math.min(1, -position.x / 100));

  return (
    <div
      className="touch-none select-none w-[320px] sm:w-[350px] relative"
      style={{
        transform: `translate(${position.x}px, ${position.y}px) rotate(${rotation}deg)`,
        transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        cursor: isDragging ? 'grabbing' : 'grab',
        opacity: isExiting ? 0 : 1,
      }}
      onMouseDown={(e) => { e.preventDefault(); handleStart(e.clientX, e.clientY); }}
      onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchMove={(e) => {
        if (!isDragging) return;
        setPosition({
          x: e.touches[0].clientX - startPosRef.current.x,
          y: e.touches[0].clientY - startPosRef.current.y,
        });
      }}
      onTouchEnd={(e) => handleEnd(e.changedTouches[0].clientX - startPosRef.current.x)}
    >
      <div className="w-full p-3 shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-sm overflow-hidden bg-white">
        <div className="relative w-full aspect-square overflow-hidden bg-gray-100">
          <Image
            src={imageUrl}
            alt="cat"
            fill
            priority
            loading="eager"
            unoptimized
            className="object-cover pointer-events-none"
          />
          {/* Stamps */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
            <div style={{ opacity: likeOpacity }} className="border-4 border-emerald-500 text-emerald-500 font-black text-4xl px-4 py-2 rounded-lg -rotate-12 uppercase">CUTE!</div>
            <div style={{ opacity: nopeOpacity }} className="border-4 border-rose-500 text-rose-500 font-black text-4xl px-4 py-2 rounded-lg rotate-12 uppercase absolute">NOPE</div>
          </div>
        </div>

        {/* Polaroid label */}
        <div className="mt-6 px-4 pb-8">
          <h2 className="text-3xl font-handwritten text-gray-800 leading-none">{name ?? 'Cat'}</h2>
          <p className="mt-2 text-sm font-handwritten text-gray-500 italic">"{description ?? '...'}"</p>
        </div>
      </div>
    </div>
  );
}