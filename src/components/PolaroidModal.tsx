import React from 'react';
import { X, Heart } from 'lucide-react';
import { PolaroidPhoto } from '../types';

interface PolaroidModalProps {
  photo: PolaroidPhoto | null;
  onClose: () => void;
}

export const PolaroidModal: React.FC<PolaroidModalProps> = ({ photo, onClose }) => {
  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative bg-amber-50/95 p-4 sm:p-6 rounded-sm shadow-2xl max-w-md w-full border border-amber-200/50 transform rotate-1 transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Washi Tape Accent */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-amber-200/70 border border-amber-300/60 shadow-xs transform -rotate-2 opacity-90" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-800/60 text-white hover:bg-slate-900 transition-all z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Photo Image */}
        <div className="aspect-square w-full overflow-hidden bg-slate-100 rounded-xs shadow-inner border border-amber-900/10 mb-4">
          <img
            src={photo.image}
            alt={photo.caption}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Polaroid Note Caption */}
        <div className="text-center px-2 py-1">
          <p className="font-handwriting text-2xl text-slate-800 leading-snug">
            "{photo.caption}"
          </p>
          {photo.date && (
            <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-rose-700/80 font-medium">
              <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
              <span>{photo.date}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
