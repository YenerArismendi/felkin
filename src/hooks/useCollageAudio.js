import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * useCollageAudio
 * -------------------------------------------------------------------------
 * Reproductor suave para el collage del álbum:
 *  - Si `audioFile` está configurado (ej: './audio/quisiera-ser.mp3'),
 *    reproduce ese recorte real con fade-in/fade-out suaves.
 *  - Si aún no se ha agregado un .mp3 local (o falla al cargar), reproduce
 *    automáticamente una serenata romántica cálida de arpa/balada (3/4)
 *    sintetizada en Web Audio API para que el collage siempre tenga música
 *    suave sin errores 404.
 */

const HARP_NOTES = {
  G2: 98.0, C3: 130.81, D3: 146.83, E3: 164.81, A2: 110.0,
  B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63, Fs4: 369.99, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, Fs5: 739.99, G5: 783.99,
};

// Serenata romántica en 3/4 (arpegio suave de arpa llanera / balada en Sol mayor)
const SERENADE_SCORE = [
  { bass: HARP_NOTES.G2, arp: [HARP_NOTES.D4, HARP_NOTES.G4, HARP_NOTES.B4], melody: HARP_NOTES.D5 },
  { arp: [HARP_NOTES.B4, HARP_NOTES.D5] },
  { arp: [HARP_NOTES.G4, HARP_NOTES.B4], melody: HARP_NOTES.E5 },

  { bass: HARP_NOTES.E3, arp: [HARP_NOTES.B3, HARP_NOTES.E4, HARP_NOTES.G4], melody: HARP_NOTES.D5 },
  { arp: [HARP_NOTES.G4, HARP_NOTES.B4] },
  { arp: [HARP_NOTES.E4, HARP_NOTES.G4], melody: HARP_NOTES.B4 },

  { bass: HARP_NOTES.C3, arp: [HARP_NOTES.E4, HARP_NOTES.G4, HARP_NOTES.C5], melody: HARP_NOTES.E5 },
  { arp: [HARP_NOTES.C5, HARP_NOTES.E5] },
  { arp: [HARP_NOTES.G4, HARP_NOTES.C5], melody: HARP_NOTES.D5 },

  { bass: HARP_NOTES.D3, arp: [HARP_NOTES.Fs4, HARP_NOTES.A4, HARP_NOTES.D5], melody: HARP_NOTES.C5 },
  { arp: [HARP_NOTES.A4, HARP_NOTES.D5] },
  { arp: [HARP_NOTES.Fs4, HARP_NOTES.A4], melody: HARP_NOTES.B4 },

  { bass: HARP_NOTES.A2, arp: [HARP_NOTES.E4, HARP_NOTES.A4, HARP_NOTES.C5], melody: HARP_NOTES.C5 },
  { arp: [HARP_NOTES.A4, HARP_NOTES.C5] },
  { arp: [HARP_NOTES.E4, HARP_NOTES.A4], melody: HARP_NOTES.D5 },

  { bass: HARP_NOTES.D3, arp: [HARP_NOTES.Fs4, HARP_NOTES.A4, HARP_NOTES.D5], melody: HARP_NOTES.B4 },
  { arp: [HARP_NOTES.A4, HARP_NOTES.C5] },
  { arp: [HARP_NOTES.Fs4, HARP_NOTES.A4], melody: HARP_NOTES.A4 },

  { bass: HARP_NOTES.G2, arp: [HARP_NOTES.D4, HARP_NOTES.G4, HARP_NOTES.B4], melody: HARP_NOTES.G4 },
  { arp: [HARP_NOTES.B4, HARP_NOTES.D5, HARP_NOTES.G5] },
  { arp: [HARP_NOTES.D5] },
];

export function useCollageAudio(globalMuted) {
  const htmlAudioRef = useRef(null);
  const fadeIntervalRef = useRef(null);

  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const synthTimerRef = useRef(null);
  const stepRef = useRef(0);

  const activeConfigRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const clearFade = () => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  };

  const stopSynth = useCallback((immediate = false) => {
    if (synthTimerRef.current) {
      clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (ctx && master && ctx.state === 'running') {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      if (immediate) {
        master.gain.setValueAtTime(0.0001, now);
      } else {
        master.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      }
    }
  }, []);

  const stopHtmlAudio = useCallback((immediate = false) => {
    clearFade();
    const audio = htmlAudioRef.current;
    if (!audio) return;

    if (immediate) {
      audio.pause();
      audio.currentTime = 0;
      return;
    }

    let step = 0;
    const totalSteps = 10;
    const startVol = audio.volume;

    fadeIntervalRef.current = setInterval(() => {
      step += 1;
      const ratio = Math.max(0, 1 - step / totalSteps);
      try {
        audio.volume = startVol * ratio;
      } catch {
        // iOS Safari mantiene volume en solo lectura
      }
      if (step >= totalSteps) {
        clearFade();
        audio.pause();
        audio.currentTime = 0;
      }
    }, 35);
  }, []);

  const stop = useCallback(
    (immediate = false) => {
      stopHtmlAudio(immediate);
      stopSynth(immediate);
      setIsPlaying(false);
    },
    [stopHtmlAudio, stopSynth]
  );

  const startSynthSerenade = useCallback(() => {
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      const warmFilter = ctx.createBiquadFilter();
      warmFilter.type = 'lowpass';
      warmFilter.frequency.setValueAtTime(2400, ctx.currentTime);

      const delay = ctx.createDelay(1.0);
      delay.delayTime.setValueAtTime(0.3, ctx.currentTime);
      const feedback = ctx.createGain();
      feedback.gain.setValueAtTime(0.24, ctx.currentTime);
      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.26, ctx.currentTime);

      master.connect(warmFilter);
      warmFilter.connect(ctx.destination);
      warmFilter.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(wet);
      wet.connect(ctx.destination);

      ctxRef.current = ctx;
      masterGainRef.current = master;
    }

    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    if (synthTimerRef.current) {
      clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
    master.gain.linearRampToValueAtTime(0.7, now + 0.65);

    const pluck = (freq, delaySec = 0, peak = 0.08, decay = 1.25, wave = 'triangle') => {
      const t = ctx.currentTime + delaySec;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(peak, t + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);

      osc.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + decay + 0.04);
    };

    stepRef.current = 0;
    const playBarStep = () => {
      const bar = SERENADE_SCORE[stepRef.current % SERENADE_SCORE.length];
      stepRef.current += 1;

      if (bar.bass) {
        pluck(bar.bass, 0, 0.14, 1.5, 'sine');
      }
      if (bar.arp) {
        bar.arp.forEach((f, idx) => pluck(f, idx * 0.045, 0.055, 1.05, 'triangle'));
      }
      if (bar.melody) {
        pluck(bar.melody, 0.03, 0.095, 1.35, 'sine');
      }
    };

    setIsPlaying(true);
    playBarStep();
    synthTimerRef.current = setInterval(playBarStep, 430);
  }, []);

  const play = useCallback(
    (config = {}) => {
      activeConfigRef.current = config;
      if (globalMuted) {
        stop(true);
        return;
      }

      stop(true);

      // Si hay archivo .mp3 configurado (ej. './audio/quisiera-ser.mp3'), intenta reproducirlo
      if (config.audioFile) {
        const audio = new Audio(config.audioFile);
        audio.loop = true;
        audio.volume = 0.02;
        if (typeof config.startSeconds === 'number' && config.startSeconds > 0) {
          audio.currentTime = config.startSeconds;
        }
        htmlAudioRef.current = audio;

        const targetVol = 0.55;
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            clearFade();
            let step = 0;
            const totalSteps = 12;
            fadeIntervalRef.current = setInterval(() => {
              step += 1;
              const nextVol = Math.min(targetVol, (targetVol * step) / totalSteps);
              try {
                audio.volume = nextVol;
              } catch {
                // iOS Safari mantiene volume en solo lectura
              }
              if (step >= totalSteps) {
                clearFade();
              }
            }, 45);
          })
          .catch(() => {
            // Si el archivo no existe o el navegador bloquea, cae limpiamente a la serenata de arpa
            htmlAudioRef.current = null;
            startSynthSerenade();
          });
      } else {
        startSynthSerenade();
      }
    },
    [globalMuted, startSynthSerenade, stop]
  );

  const toggle = useCallback(() => {
    if (isPlaying) {
      stop(false);
    } else if (!globalMuted) {
      play(activeConfigRef.current || {});
    }
  }, [globalMuted, isPlaying, play, stop]);

  useEffect(() => {
    if (globalMuted && isPlaying) {
      stop(false);
    }
  }, [globalMuted, isPlaying, stop]);

  useEffect(() => {
    return () => {
      stop(true);
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, [stop]);

  return {
    isPlaying,
    play,
    stop,
    toggle,
  };
}

