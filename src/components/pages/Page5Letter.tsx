import React from 'react';
import { motion } from 'motion/react';
import { BirthdayContent } from '../../types';
import { audioEngine } from '../../utils/soundEngine';
import { ArrowRight, Heart } from 'lucide-react';

interface Page5LetterProps {
  data: BirthdayContent['page5'];
  onNext: () => void;
}

export const Page5Letter: React.FC<Page5LetterProps> = ({ data, onNext }) => {
  const handleNext = () => {
    audioEngine.playSparkle();
    audioEngine.playPageTurn();
    onNext();
  };

  return (
    <section id="page5" className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative z-10 py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: -30 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="card letter-card w-full max-w-2xl glass-card p-6 sm:p-12 text-[#F5F5F0] relative overflow-hidden"
      >
        {/* Stamp Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <h1 className="serif text-2xl sm:text-3xl font-bold text-[#F5F5F0] flex items-center gap-2">
            {data.title}
          </h1>
          <div className="w-12 h-14 bg-pink-500/10 border border-pink-500/30 rounded-md flex flex-col items-center justify-center p-1 transform rotate-3 shadow-md">
            <Heart className="w-5 h-5 text-pink-400 fill-pink-500" />
            <span className="text-[9px] uppercase tracking-tighter text-pink-300 font-bold mt-0.5">Utari</span>
          </div>
        </div>

        {/* Letter Body */}
        <div className="letter space-y-4 serif italic text-xl sm:text-2xl text-[#D4D4D0] leading-relaxed max-h-[58vh] overflow-y-auto pr-2">
          {data.paragraphs.map((p, index) => (
            <p key={index} className={p.includes('Happy Birthday') ? 'text-2xl sm:text-3xl text-pink-400 font-bold not-italic font-sans pt-2 text-right' : ''}>
              {p}
            </p>
          ))}
        </div>

        {/* Footer Button */}
        <div className="mt-8 pt-4 border-t border-white/10 flex justify-end">
          <button
            id="endingButton"
            onClick={handleNext}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-pink-500 hover:text-white transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer border border-white/20 active:scale-95"
          >
            <span>{data.buttonText}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
};
