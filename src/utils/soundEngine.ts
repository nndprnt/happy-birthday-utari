// Web Audio API Sound Synthesizer & Audio Manager for Happy Birthday Utari App

class AudioEngine {
  private ctx: AudioContext | null = null;
  private isPlayingMusic = false;
  private musicInterval: number | null = null;
  private isMuted = false;
  private audioEl: HTMLAudioElement | null = null;

  // Candidate built-in audio sources (placed in public or assets)
  private candidateSources: string[] = [
    '/music.mp3',
    'music.mp3',
    '/bgm.mp3',
    'bgm.mp3',
    'https://assets.mixkit.co/music/preview/mixkit-romantic-sunburst-238.mp3'
  ];

  constructor() {
    this.initAudioElement(this.candidateSources[0]);
  }

  private initAudioElement(src: string) {
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl = null;
    }
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.6;
    this.audioEl = audio;
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playTone(freq: number, type: OscillatorType = 'sine', duration = 1.2, delay = 0, gainVal = 0.15) {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + delay + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + duration);
    } catch {
      // Audio fallback silent
    }
  }

  public playChord(freqs: number[], duration = 2.0, delay = 0) {
    freqs.forEach((freq, i) => {
      this.playTone(freq, 'sine', duration, delay + i * 0.08, 0.1);
    });
  }

  public playSparkle() {
    if (this.isMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
    notes.forEach((freq, idx) => {
      this.playTone(freq, 'sine', 0.8, idx * 0.06, 0.12);
    });
  }

  public playHeartBeat() {
    if (this.isMuted) return;
    this.playTone(120, 'triangle', 0.3, 0, 0.25);
    this.playTone(100, 'triangle', 0.3, 0.15, 0.2);
  }

  public playPageTurn() {
    if (this.isMuted) return;
    try {
      this.playTone(400, 'sine', 0.1, 0, 0.05);
      this.playTone(600, 'sine', 0.15, 0.05, 0.08);
      setTimeout(() => this.playSparkle(), 600);
    } catch {
      // Audio fallback
    }
  }

  public playBlowCandles() {
    if (this.isMuted) return;
    try {
      this.playTone(300, 'triangle', 0.4, 0, 0.2);
      this.playTone(200, 'triangle', 0.5, 0.1, 0.15);
      setTimeout(() => this.playSparkle(), 400);
    } catch {
      // Audio fallback
    }
  }

  // Loop background music
  public startMusic() {
    if (this.isPlayingMusic) return;
    this.isPlayingMusic = true;
    this.playCandidateSource(0);
  }

  private playAudioSource(src: string, fallbackIdx: number) {
    this.initAudioElement(src);
    if (!this.audioEl) return;

    this.audioEl.currentTime = 0;
    const playPromise = this.audioEl.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          // Playing built-in audio track successfully!
        })
        .catch(() => {
          if (fallbackIdx + 1 < this.candidateSources.length) {
            this.playCandidateSource(fallbackIdx + 1);
          } else {
            this.startSynthMusic();
          }
        });
    } else {
      this.startSynthMusic();
    }
  }

  private playCandidateSource(index: number) {
    if (index >= this.candidateSources.length) {
      this.startSynthMusic();
      return;
    }
    this.playAudioSource(this.candidateSources[index], index);
  }

  private startSynthMusic() {
    this.initContext();

    const progression = [
      [261.63, 329.63, 392.00, 493.88, 523.25], // Cmaj7
      [220.00, 261.63, 329.63, 392.00, 440.00], // Am9
      [174.61, 261.63, 329.63, 349.23, 523.25], // Fmaj7
      [196.00, 246.94, 293.66, 349.23, 392.00]  // G7
    ];

    let step = 0;

    const playStep = () => {
      if (!this.isPlayingMusic) return;
      const chord = progression[step % progression.length];
      this.playChord(chord, 3.8);

      const melodyNotes = [chord[0] * 2, chord[2] * 2, chord[1] * 2, chord[3] * 2];
      melodyNotes.forEach((mNote, i) => {
        this.playTone(mNote, 'sine', 1.5, i * 0.7 + 0.4, 0.04);
      });

      step++;
    };

    playStep();
    this.musicInterval = window.setInterval(playStep, 3800);
  }

  public stopMusic() {
    this.isPlayingMusic = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.musicInterval !== null) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  public toggleMusic() {
    if (this.isPlayingMusic) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
    return this.isPlayingMusic;
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stopMusic();
    }
    return this.isMuted;
  }

  public getMusicState() {
    return {
      isPlaying: this.isPlayingMusic,
      isMuted: this.isMuted,
    };
  }
}

export const audioEngine = new AudioEngine();
