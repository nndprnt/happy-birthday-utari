import React from 'react';
import { PageId } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { audioEngine } from '../utils/soundEngine';

interface NavigationControlsProps {
  currentPage: PageId;
  onSelectPage: (page: PageId) => void;
}

const pagesSequence: PageId[] = ['page1', 'page2', 'page3', 'page4', 'page5', 'page6', 'page7'];

export const NavigationControls: React.FC<NavigationControlsProps> = ({ currentPage, onSelectPage }) => {
  if (currentPage === 'loading') return null;

  const currentIndex = pagesSequence.indexOf(currentPage);

  const handlePrev = () => {
    if (currentIndex > 0) {
      audioEngine.playPageTurn();
      onSelectPage(pagesSequence[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < pagesSequence.length - 1) {
      audioEngine.playPageTurn();
      onSelectPage(pagesSequence[currentIndex + 1]);
    }
  };

  return (
    <div className="fixed bottom-4 inset-x-0 z-40 flex items-center justify-center gap-3 pointer-events-none">
      <div className="bg-[#050505]/80 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full shadow-2xl flex items-center gap-3 pointer-events-auto">
        {/* Prev Step Button */}
        <button
          onClick={handlePrev}
          disabled={currentIndex <= 0}
          className={`p-1 rounded-full transition-all ${
            currentIndex > 0 ? 'text-[#F5F5F0] hover:bg-white/10 active:scale-95 cursor-pointer' : 'text-zinc-600 opacity-40 cursor-not-allowed'
          }`}
          title="Halaman Sebelumnya"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Step dots */}
        <div className="flex items-center gap-1.5">
          {pagesSequence.map((page, index) => {
            const isActive = currentPage === page;
            return (
              <button
                key={page}
                onClick={() => {
                  audioEngine.playPageTurn();
                  onSelectPage(page);
                }}
                className={`transition-all rounded-full ${
                  isActive
                    ? 'w-5 h-2 bg-pink-500 shadow-[0_0_10px_#ec4899]'
                    : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                }`}
                title={`Halaman ${index + 1}`}
              />
            );
          })}
        </div>

        {/* Next Step Button */}
        <button
          onClick={handleNext}
          disabled={currentIndex >= pagesSequence.length - 1}
          className={`p-1 rounded-full transition-all ${
            currentIndex < pagesSequence.length - 1
              ? 'text-[#F5F5F0] hover:bg-white/10 active:scale-95 cursor-pointer'
              : 'text-zinc-600 opacity-40 cursor-not-allowed'
          }`}
          title="Halaman Selanjutnya"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
