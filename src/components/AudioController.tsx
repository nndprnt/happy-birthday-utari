import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Music, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/soundEngine';

export const AudioController: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const syncState = () => {
      const state = audioEngine.getMusicState();
      setIsPlaying(state.isPlaying);
      setIsMuted(state.isMuted);
    };
    syncState();
  }, [isPlaying]);

  const handleToggleMusic = () => {
    const playing = audioEngine.toggleMusic();
    setIsPlaying(playing);
    if (playing) {
      audioEngine.playSparkle();
    }
  };

  const handleToggleMute = () => {
    const muted = audioEngine.toggleMute();
    setIsMuted(muted);
    if (muted) {
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-[#050505]/80 backdrop-blur-xl border border-white/10 p-2 rounded-full shadow-2xl text-[#F5F5F0]">
      <button
        onClick={handleToggleMusic}
        id="audioToggleBtn"
        className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/20 hover:bg-pink-500/30 transition-all text-xs font-semibold uppercase tracking-wider text-pink-300 border border-pink-500/30 active:scale-95 cursor-pointer"
        title="Putar Musik Latar"
      >
        <Music className={`w-3.5 h-3.5 ${isPlaying ? 'animate-bounce text-pink-400' : 'text-zinc-500'}`} />
        <span>{isPlaying ? 'Musik On' : 'Putar Musik 🎵'}</span>
      </button>

      <button
        onClick={handleToggleMute}
        id="audioMuteBtn"
        className="p-1.5 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white transition-all active:scale-95 cursor-pointer"
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? <VolumeX className="w-4 h-4 text-zinc-500" /> : <Volume2 className="w-4 h-4 text-pink-400" />}
      </button>

      <button
        onClick={() => audioEngine.playSparkle()}
        id="audioSparkleBtn"
        className="p-1.5 rounded-full hover:bg-white/10 text-amber-300 transition-all active:scale-95 cursor-pointer"
        title="Kesan Suara Sparkle ✨"
      >
        <Sparkles className="w-4 h-4" />
      </button>
    </div>
  );
};
