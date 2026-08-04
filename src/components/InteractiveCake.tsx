import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { audioEngine } from '../utils/soundEngine';
import { Sparkles, RefreshCw } from 'lucide-react';

export const InteractiveCake: React.FC = () => {
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [allBlown, setAllBlown] = useState(false);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f43f5e', '#fbbf24', '#e879f9', '#38bdf8', '#ffffff']
    });
  };

  const handleBlowCandle = (index: number) => {
    if (!candlesLit[index]) return;

    const nextLit = [...candlesLit];
    nextLit[index] = false;
    setCandlesLit(nextLit);

    audioEngine.playSparkle();

    if (nextLit.every((c) => !c)) {
      setAllBlown(true);
      audioEngine.playBlowCandles();
      setTimeout(() => triggerConfetti(), 300);
    }
  };

  const handleBlowAll = () => {
    setCandlesLit([false, false, false]);
    setAllBlown(true);
    audioEngine.playBlowCandles();
    triggerConfetti();
  };

  const handleRelight = () => {
    setCandlesLit([true, true, true]);
    setAllBlown(false);
    audioEngine.playSparkle();
  };

  return (
    <div className="flex flex-col items-center justify-center my-6">
      {/* Cake Container */}
      <div className="relative group cursor-pointer" onClick={handleBlowAll}>
        {/* Glow halo behind cake */}
        <div className="absolute -inset-4 bg-gradient-to-r from-pink-500/20 via-rose-500/30 to-amber-500/20 rounded-full blur-xl opacity-80 group-hover:opacity-100 transition-opacity" />

        <div className="relative flex flex-col items-center">
          {/* Candles */}
          <div className="flex gap-6 mb-1 z-10">
            {candlesLit.map((lit, i) => (
              <div
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  handleBlowCandle(i);
                }}
                className="flex flex-col items-center cursor-pointer transform hover:scale-110 transition-transform"
                title="Sentuh atau tiup lilin!"
              >
                {/* Flame */}
                {lit ? (
                  <div className="relative flex flex-col items-center mb-1">
                    <div className="w-4 h-6 bg-gradient-to-t from-amber-500 via-yellow-300 to-white rounded-full animate-flicker shadow-[0_0_12px_#f59e0b]" />
                    <div className="absolute -inset-1 bg-yellow-400/30 rounded-full blur-xs" />
                  </div>
                ) : (
                  /* Smoke when blown */
                  <div className="h-6 flex flex-col items-center justify-end text-slate-300/60 text-xs font-bold animate-pulse">
                    💨
                  </div>
                )}
                {/* Candle Stick */}
                <div className="w-2.5 h-10 bg-gradient-to-b from-rose-200 via-pink-300 to-rose-400 rounded-xs border-x border-rose-300/40 shadow-xs" />
              </div>
            ))}
          </div>

          {/* Cake Top Layer */}
          <div className="w-36 h-12 bg-gradient-to-r from-pink-200 via-rose-100 to-pink-200 rounded-t-2xl border-t-4 border-rose-300 shadow-md relative overflow-hidden flex items-center justify-center">
            {/* Frosting Drips */}
            <div className="absolute top-0 inset-x-0 h-4 bg-rose-400/20 rounded-b-full" />
            <div className="text-xl select-none">🍓 🫐 🍓</div>
          </div>

          {/* Cake Middle Layer */}
          <div className="w-44 h-14 bg-gradient-to-r from-rose-400 via-pink-400 to-rose-400 border-t-4 border-pink-200 shadow-lg relative flex items-center justify-center">
            <div className="text-amber-100 text-xs font-semibold tracking-wider uppercase">
              ✨ Happy Birthday Utari ✨
            </div>
          </div>

          {/* Cake Base Plate */}
          <div className="w-56 h-4 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 rounded-full shadow-xl border border-amber-300/60 -mt-1" />
        </div>
      </div>

      {/* Action Prompts */}
      <div className="mt-4 flex flex-col items-center gap-2">
        {!allBlown ? (
          <button
            onClick={handleBlowAll}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/40 rounded-full text-xs font-medium transition-all active:scale-95 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Sentuh untuk tiup semua lilin! 🎂</span>
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-xs text-rose-200 font-medium animate-pulse">
              🎉 Semua doa terbaik untuk Utari! ✨
            </span>
            <button
              onClick={handleRelight}
              className="p-1.5 bg-rose-900/60 hover:bg-rose-800 text-rose-200 rounded-full border border-rose-400/30 transition-all text-xs flex items-center gap-1 px-2.5"
              title="Nyalakan lilin lagi"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Nyalakan lagi</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
