import React from 'react';
import { motion } from 'motion/react';
import { BirthdayContent } from '../../types';
import { InteractiveCake } from '../InteractiveCake';
import { audioEngine } from '../../utils/soundEngine';
import { Moon } from 'lucide-react';

interface Page6WishesProps {
  data: BirthdayContent['page6'];
  onNext: () => void;
}

export const Page6Wishes: React.FC<Page6WishesProps> = ({ data, onNext }) => {
  const handleNext = () => {
    audioEngine.playSparkle();
    onNext();
  };

  return (
    <section id="page6" className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative z-10 py-10">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="card w-full max-w-xl glass-card p-6 sm:p-12 text-center relative overflow-hidden"
      >
        {/* Interactive Cake */}
        <InteractiveCake />

        <h2 className="tracking-[0.3em] text-[10px] uppercase font-semibold text-pink-400 mb-2">
          {data.title}
        </h2>

        <h1 className="serif text-3xl sm:text-4xl font-bold text-[#F5F5F0] mb-6">
          {data.recipientHeader}
        </h1>

        <div className="serif italic text-base sm:text-lg text-[#D4D4D0] opacity-90 space-y-3 mb-8 leading-relaxed">
          {data.paragraphs.map((paragraph, idx) => (
            <p key={idx} className={paragraph.includes('❤️') || paragraph.includes('😊') ? 'not-italic font-sans text-sm font-semibold text-pink-300' : ''}>
              {paragraph}
            </p>
          ))}
        </div>

        <button
          id="finishButton"
          onClick={handleNext}
          className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-pink-500 hover:text-white transition-all shadow-xl flex items-center justify-center gap-2 mx-auto cursor-pointer border border-white/20 active:scale-95"
        >
          <Moon className="w-4 h-4" />
          <span>{data.buttonText}</span>
        </button>
      </motion.div>
    </section>
  );
};
