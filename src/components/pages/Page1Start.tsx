import React from 'react';
import { motion } from 'motion/react';
import { BirthdayContent } from '../../types';
import { audioEngine } from '../../utils/soundEngine';
import { Gift } from 'lucide-react';

interface Page1StartProps {
  data: BirthdayContent['page1'];
  onNext: () => void;
}

export const Page1Start: React.FC<Page1StartProps> = ({ data, onNext }) => {
  const handleStart = () => {
    audioEngine.startMusic();
    audioEngine.playSparkle();
    onNext();
  };

  return (
    <section id="page1" className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full max-w-lg glass-card p-8 sm:p-12 text-center relative overflow-hidden group"
      >
        {/* Subtle top border accent */}
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-pink-500/50 to-transparent" />

        <div className="mb-4">
          <span className="tracking-[0.3em] text-[10px] uppercase opacity-70 font-semibold text-pink-400 border border-pink-500/20 px-3.5 py-1 rounded-full bg-pink-500/5">
            {data.miniTitle}
          </span>
        </div>

        <h1 className="serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#F5F5F0] mb-6 tracking-tight leading-tight">
          {data.title}
        </h1>

        <div className="serif italic text-lg sm:text-xl leading-relaxed text-[#D4D4D0] opacity-90 space-y-3 mb-8">
          {data.text.map((paragraph, idx) => (
            <p key={idx} className={idx === data.text.length - 1 ? 'not-italic font-sans text-sm tracking-wide text-pink-300 pt-2' : ''}>
              {paragraph}
            </p>
          ))}
        </div>

        <button
          id="startButton"
          onClick={handleStart}
          className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-pink-500 hover:text-white transition-all shadow-xl flex items-center justify-center gap-2 mx-auto cursor-pointer border border-white/20 active:scale-95"
        >
          <Gift className="w-4 h-4" />
          <span>{data.buttonText}</span>
        </button>
      </motion.div>
    </section>
  );
};
