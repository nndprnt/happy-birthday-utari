import React from 'react';
import { motion } from 'motion/react';
import { BirthdayContent } from '../../types';
import { StarrySkyCanvas } from '../StarrySkyCanvas';
import { audioEngine } from '../../utils/soundEngine';
import { RotateCcw, Heart } from 'lucide-react';

interface Page7EndingProps {
  data: BirthdayContent['page7'];
  onRestart: () => void;
}

export const Page7Ending: React.FC<Page7EndingProps> = ({ data, onRestart }) => {
  const handleRestart = () => {
    audioEngine.playSparkle();
    onRestart();
  };

  return (
    <section id="page7" className="page ending-page min-h-screen relative flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Starry Sky Canvas */}
      <StarrySkyCanvas />

      {/* Content overlay */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="ending-content relative z-10 w-full max-w-lg glass-card p-8 sm:p-12 text-center text-[#F5F5F0]"
      >
        <div className="mb-4">
          <Heart className="w-8 h-8 text-pink-400 fill-pink-500/40 mx-auto animate-pulse" />
        </div>

        <h2 className="serif text-3xl sm:text-4xl font-bold text-[#F5F5F0] mb-6">
          {data.title}
        </h2>

        <div className="serif italic text-[#D4D4D0] opacity-90 space-y-3 mb-8 text-base sm:text-lg leading-relaxed">
          {data.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <h3 className="serif text-xl sm:text-2xl text-pink-300 font-semibold mb-8">
          {data.signature}
        </h3>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={handleRestart}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-pink-500 hover:text-white transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer border border-white/20 active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ulangi Hadiah Ini 💖</span>
          </button>
        </div>

        <p className="text-[10px] text-zinc-400 mt-6 tracking-[0.2em] uppercase font-sans">
          ✨ Touch the sky to create shooting stars ✨
        </p>
      </motion.div>
    </section>
  );
};
