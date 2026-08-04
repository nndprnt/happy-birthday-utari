import React, { useEffect, useState } from 'react';
import { PageId } from '../types';

interface BackgroundEffectsProps {
  currentPage: PageId;
}

interface HeartParticle {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export const BackgroundEffects: React.FC<BackgroundEffectsProps> = ({ currentPage }) => {
  const [hearts, setHearts] = useState<HeartParticle[]>([]);

  useEffect(() => {
    // Generate initial random heart floating elements
    const initialHearts: HeartParticle[] = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 16 + 12,
      duration: Math.random() * 10 + 12,
      delay: Math.random() * 8,
      opacity: Math.random() * 0.3 + 0.15
    }));
    setHearts(initialHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#050505]">
      {/* Glow spot 1: Purple glow */}
      <div
        className="glow-spot -top-48 -left-48 opacity-80"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.18) 0%, rgba(0, 0, 0, 0) 70%)'
        }}
      />

      {/* Glow spot 2: Pink glow */}
      <div
        className="glow-spot -bottom-48 -right-48 opacity-80"
        style={{
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, rgba(0, 0, 0, 0) 70%)'
        }}
      />

      {/* Glow spot 3: Center subtle accent glow */}
      <div
        className="glow-spot top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-60"
        style={{
          background: 'radial-gradient(circle, rgba(244, 114, 182, 0.08) 0%, rgba(0, 0, 0, 0) 65%)'
        }}
      />

      {/* Floating Heart Elements (hidden on Page 7 to make way for starry sky) */}
      {currentPage !== 'page7' &&
        hearts.map((h) => (
          <div
            key={h.id}
            className="absolute text-pink-400/30 select-none animate-float"
            style={{
              left: `${h.left}%`,
              bottom: '-10%',
              fontSize: `${h.size}px`,
              animationDuration: `${h.duration}s`,
              animationDelay: `${h.delay}s`,
              animationIterationCount: 'infinite',
              opacity: h.opacity
            }}
          >
            ❤️
          </div>
        ))}
    </div>
  );
};
