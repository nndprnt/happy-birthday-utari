import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BirthdayContent, PolaroidPhoto } from '../../types';
import { PolaroidModal } from '../PolaroidModal';
import { audioEngine } from '../../utils/soundEngine';
import { Mail, ZoomIn } from 'lucide-react';

interface Page3MemoriesProps {
  data: BirthdayContent['page3'];
  onNext: () => void;
}

export const Page3Memories: React.FC<Page3MemoriesProps> = ({ data, onNext }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<PolaroidPhoto | null>(null);

  const handlePhotoClick = (photo: PolaroidPhoto) => {
    audioEngine.playSparkle();
    setSelectedPhoto(photo);
  };

  const handleNext = () => {
    audioEngine.playPageTurn();
    onNext();
  };

  // Rotation angles for aesthetic layout
  const rotations = ['-rotate-2', 'rotate-3', '-rotate-3', 'rotate-2'];

  return (
    <section id="page3" className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative z-10 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full max-w-4xl glass-card p-6 sm:p-12 text-center relative overflow-hidden"
      >
        <h1 className="serif text-3xl sm:text-4xl font-bold text-[#F5F5F0] mb-2">
          {data.title}
        </h1>

        <p className="serif italic text-[#D4D4D0] opacity-80 text-sm sm:text-base mb-8 max-w-md mx-auto">
          {data.subtitle}
        </p>

        {/* Gallery Grid */}
        <div className="gallery grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {data.photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              onClick={() => handlePhotoClick(photo)}
              className={`polaroid-item rounded-xs shadow-2xl transform ${rotations[index % rotations.length]} hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-300 cursor-pointer group relative flex flex-col justify-between`}
            >
              <div className="aspect-square w-full overflow-hidden bg-[#1a1a1a] mb-2 relative">
                <img
                  src={photo.image}
                  alt={photo.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <ZoomIn className="w-6 h-6 text-pink-300 drop-shadow-md" />
                </div>
              </div>

              <p className="font-handwriting text-slate-900 text-lg sm:text-xl leading-tight text-center py-1">
                {photo.caption}
              </p>
            </motion.div>
          ))}
        </div>

        <button
          id="letterButton"
          onClick={handleNext}
          className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-pink-500 hover:text-white transition-all shadow-xl flex items-center justify-center gap-2 mx-auto cursor-pointer border border-white/20 active:scale-95"
        >
          <Mail className="w-4 h-4" />
          <span>{data.buttonText}</span>
        </button>
      </motion.div>

      {/* Lightbox Modal */}
      <PolaroidModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </section>
  );
};

