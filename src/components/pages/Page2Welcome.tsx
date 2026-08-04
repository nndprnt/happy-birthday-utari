import React from 'react';
import { motion } from 'motion/react';
import { BirthdayContent } from '../../types';
import { audioEngine } from '../../utils/soundEngine';
import { ArrowRight, Heart } from 'lucide-react';

interface Page2WelcomeProps {
  data: BirthdayContent['page2'];
  profileImage: string;
  onNext: () => void;
}

export const Page2Welcome: React.FC<Page2WelcomeProps> = ({
  data,
  profileImage,
  onNext,
}) => {
  const handleNext = () => {
    audioEngine.playPageTurn();
    onNext();
  };

  return (
    <section id="page2" className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full max-w-lg glass-card p-8 sm:p-12 text-center relative overflow-hidden"
      >
        {/* Profile Photo */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 mx-auto mb-6 group">
          <div className="absolute -inset-2 bg-gradient-to-tr from-pink-500 via-purple-500 to-amber-400 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-opacity animate-pulse" />
          <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/20 shadow-2xl bg-black">
            <img
              src={profileImage}
              alt="Utari"
              referrerPolicy="no-referrer"
              className="profile-photo w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="absolute bottom-1 right-1 bg-pink-500 text-white p-2 rounded-full shadow-xl border border-white/30">
            <Heart className="w-4 h-4 fill-white" />
          </div>
        </div>

        <h1 className="tracking-[0.3em] text-[10px] uppercase font-semibold text-pink-400 mb-2">
          {data.title}
        </h1>

        <h2 className="serif text-3xl sm:text-4xl font-bold text-[#F5F5F0] mb-6">
          {data.welcome}
        </h2>

        <div className="serif italic text-base sm:text-lg text-[#D4D4D0] opacity-90 space-y-3 mb-8 leading-relaxed">
          {data.text.map((paragraph, idx) => (
            <p key={idx} className={idx === data.text.length - 1 ? 'not-italic font-sans text-sm font-semibold text-pink-300' : ''}>
              {paragraph}
            </p>
          ))}
        </div>

        <button
          id="galleryButton"
          onClick={handleNext}
          className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-pink-500 hover:text-white transition-all shadow-xl flex items-center justify-center gap-2 mx-auto cursor-pointer border border-white/20 active:scale-95"
        >
          <span>{data.buttonText}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </section>
  );
};

