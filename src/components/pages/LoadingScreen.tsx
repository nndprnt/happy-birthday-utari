import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { audioEngine } from '../../utils/soundEngine';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const handleScreenClick = () => {
    audioEngine.startMusic();
    audioEngine.playSparkle();
    onComplete();
  };

  return (
    <section
      id="loading"
      className="fixed inset-0 z-40 flex flex-col items-center justify-center cursor-pointer bg-[#050505]/95 backdrop-blur-xl text-[#F5F5F0] p-6"
      onClick={handleScreenClick}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="flex flex-col items-center gap-4 text-center"
      >
        <h2
          id="loadingText"
          className="serif text-5xl sm:text-6xl md:text-7xl text-[#F5F5F0] tracking-tight font-light animate-pulse"
        >
          Hai...
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-xs sm:text-sm text-pink-400 font-medium tracking-[0.2em] uppercase mt-4"
        >
          Sentuh layar untuk memulai ✨
        </motion.p>
      </motion.div>
    </section>
  );
};
