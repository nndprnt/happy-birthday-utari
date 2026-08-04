import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BirthdayContent } from '../../types';
import { audioEngine } from '../../utils/soundEngine';
import { Heart, Sparkles } from 'lucide-react';

interface Page4EnvelopeProps {
  data: BirthdayContent['page4'];
  envelopeImage: string;
  onNext: () => void;
}

export const Page4Envelope: React.FC<Page4EnvelopeProps> = ({ data, envelopeImage, onNext }) => {
  const [isOpenAnimation, setIsOpenAnimation] = useState(false);

  const handleOpenLetter = () => {
    setIsOpenAnimation(true);
    audioEngine.playSparkle();
    audioEngine.playPageTurn();

    setTimeout(() => {
      onNext();
    }, 900);
  };

  return (
    <section id="page4" className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full max-w-lg glass-card p-8 sm:p-12 text-center relative overflow-hidden"
      >
        {/* Envelope Container */}
        <div className="relative w-44 h-44 sm:w-56 sm:h-56 mx-auto mb-6 flex items-center justify-center group cursor-pointer" onClick={handleOpenLetter}>
          <div className="absolute -inset-2 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full blur-xl opacity-70 group-hover:opacity-100 transition-opacity" />

          <motion.div
            animate={isOpenAnimation ? { scale: 1.1, rotate: [0, -5, 5, 0] } : { y: [0, -8, 0] }}
            transition={{ duration: isOpenAnimation ? 0.6 : 3, repeat: isOpenAnimation ? 0 : Infinity, ease: 'easeInOut' }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <img
              src={envelopeImage}
              alt="Envelope"
              referrerPolicy="no-referrer"
              className="envelope max-w-full max-h-full object-contain filter drop-shadow-2xl"
            />
          </motion.div>
        </div>

        <h2 className="serif text-2xl sm:text-3xl font-semibold text-[#F5F5F0] mb-8 leading-snug">
          {data.subtitle}
        </h2>

        <button
          id="openLetter"
          onClick={handleOpenLetter}
          className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-pink-500 hover:text-white transition-all shadow-xl flex items-center justify-center gap-2 mx-auto cursor-pointer border border-white/20 active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-pink-500 hover:text-white" />
          <span>{data.buttonText}</span>
        </button>
      </motion.div>
    </section>
  );
};
