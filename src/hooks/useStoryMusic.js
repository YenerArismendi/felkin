import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * useStoryMusic
 * -------------------------------------------------------------------------
 * Reproductor musical ambiental suave (Web Audio API: celesta / piano de
 * fieltro / caja de música con filtro cálido paso-bajo y eco delicado).
 *
 * Cada cuento tiene su propia composición original inspirada en la atmósfera
 * de la historia/película:
 *  - 'bella-bestia'    : Vals romántico de salón (3/4, cálido y elegante)
 *  - 'sol-luna'        : Nocturno lunar y solar (etéreo y envolvente)
 *  - 'milo-kida'       : Arpegio místico cristalino (misterio y descubrimiento)
 *  - 'principito-rosa' : Vals tierno de caja de música francesa (íntimo y dulce)
 *
 * Respeta el mute global, hace fade-in/fade-out suaves y se detiene limpio
 * al cerrar el lector del cuento.
 */

// Frecuencias exactas en Hz
const N = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.0, B5: 987.77,
};

const STORY_SCORES = {
  // Vals romántico de salón en 3/4 (D mayor / G mayor)
  'bella-bestia': {
    label: 'Vals del Salón · Caja de música',
    stepMs: 470,
    steps: [
      { bass: N.D3, notes: [N.Fs4, N.A4] },
      { notes: [N.D5] },
      { notes: [N.E5] },
      { bass: N.G3, notes: [N.B4, N.D5] },
      { notes: [N.Fs5] },
      { notes: [N.E5] },
      { bass: N.A3, notes: [N.E4, N.A4] },
      { notes: [N.D5] },
      { notes: [N.B4] },
      { bass: N.D3, notes: [N.Fs4, N.A4] },
      { notes: [N.D5] },
      { notes: [] },
      { bass: N.B3, notes: [N.D4, N.Fs4] },
      { notes: [N.A4] },
      { notes: [N.B4] },
      { bass: N.G3, notes: [N.B4, N.D5] },
      { notes: [N.E5] },
      { notes: [N.D5] },
      { bass: N.A3, notes: [N.E4, N.G4] },
      { notes: [N.Fs5] },
      { notes: [N.E5] },
      { bass: N.D3, notes: [N.D4, N.Fs4, N.A4] },
      { notes: [N.D5] },
      { notes: [] },
    ],
  },

  // Nocturno del Eclipse (Fmaj7 / Dm9 / Bbmaj7 — luna grave + sol brillante)
  'sol-luna': {
    label: 'Nocturno del Eclipse · Piano suave',
    stepMs: 560,
    steps: [
      { bass: N.F3, notes: [N.A4, N.C5] },
      { notes: [N.E5] },
      { notes: [N.G5] },
      { notes: [N.E5] },
      { bass: N.D3, notes: [N.F4, N.A4] },
      { notes: [N.C5] },
      { notes: [N.E5] },
      { notes: [N.D5] },
      { bass: N.G3, notes: [N.Bb4, N.D5] },
      { notes: [N.F5] },
      { notes: [N.E5] },
      { notes: [N.C5] },
      { bass: N.C3, notes: [N.G4, N.Bb4] },
      { notes: [N.E5] },
      { notes: [N.D5] },
      { notes: [N.C5] },
    ],
  },

  // Tema cristalino místico (Atlantis — escala lidia luminosa y agua)
  'milo-kida': {
    label: 'Cristal de Atlantis · Arpa celeste',
    stepMs: 420,
    steps: [
      { bass: N.E3, notes: [N.B4] },
      { notes: [N.E5] },
      { notes: [N.Fs5] },
      { notes: [N.G5] },
      { bass: N.C3, notes: [N.G4, N.E5] },
      { notes: [N.B4] },
      { notes: [N.D5] },
      { notes: [N.G5] },
      { bass: N.D3, notes: [N.A4, N.Fs5] },
      { notes: [N.D5] },
      { notes: [N.E5] },
      { notes: [N.A5] },
      { bass: N.E3, notes: [N.B4, N.G5] },
      { notes: [N.Fs5] },
      { notes: [N.E5] },
      { notes: [N.B4] },
    ],
  },

  // Vals tierno de caja de música francesa (Am / F / C / G)
  'principito-rosa': {
    label: 'Vals de la Rosa · Caja de música',
    stepMs: 490,
    steps: [
      { bass: N.A3, notes: [N.C5, N.E5] },
      { notes: [N.A5] },
      { notes: [N.E5] },
      { bass: N.F3, notes: [N.A4, N.C5] },
      { notes: [N.F5] },
      { notes: [N.E5] },
      { bass: N.C3, notes: [N.G4, N.C5] },
      { notes: [N.E5] },
      { notes: [N.D5] },
      { bass: N.G3, notes: [N.B4, N.D5] },
      { notes: [N.G5] },
      { notes: [N.E5] },
      { bass: N.A3, notes: [N.C5, N.E5] },
      { notes: [N.G5] },
      { notes: [N.F5] },
      { bass: N.F3, notes: [N.A4, N.C5] },
      { notes: [N.E5] },
      { notes: [N.D5] },
      { bass: N.E3, notes: [N.B4, N.E5] },
      { notes: [N.D5] },
      { notes: [N.B4] },
      { bass: N.A3, notes: [N.A4, N.C5, N.E5] },
      { notes: [] },
      { notes: [] },
    ],
  },
};

export function useStoryMusic(globalMuted) {
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timerRef = useRef(null);
  const stepIndexRef = useRef(0);
  const activeStoryRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackLabel, setCurrentTrackLabel] = useState('');

  const stopInternal = useCallback((immediate = false) => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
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

    setIsPlaying(false);
  }, []);

  const ensureAudioGraph = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      // Filtro paso-bajo cálido para quitar cualquier brillo áspero
      const warmFilter = ctx.createBiquadFilter();
      warmFilter.type = 'lowpass';
      warmFilter.frequency.setValueAtTime(2100, ctx.currentTime);

      // Eco sutil tipo sala de piano / caja de música
      const delay = ctx.createDelay(1.0);
      delay.delayTime.setValueAtTime(0.32, ctx.currentTime);
      const feedback = ctx.createGain();
      feedback.gain.setValueAtTime(0.24, ctx.currentTime);
      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.28, ctx.currentTime);

      master.connect(warmFilter);
      warmFilter.connect(ctx.destination);

      warmFilter.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(wetGain);
      wetGain.connect(ctx.destination);

      ctxRef.current = ctx;
      masterGainRef.current = master;
    }

    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }

    return { ctx: ctxRef.current, master: masterGainRef.current };
  }, []);

  const triggerNote = useCallback((ctx, master, freq, isBass = false) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmOsc = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Armónico suave de celesta/piano
    harmOsc.type = 'triangle';
    harmOsc.frequency.setValueAtTime(isBass ? freq * 2 : freq * 2, now);
    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(isBass ? 0.14 : 0.08, now);

    const peak = isBass ? 0.13 : 0.085;
    const decay = isBass ? 1.55 : 1.15;

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(peak, now + 0.035);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    osc.connect(noteGain);
    harmOsc.connect(harmGain);
    harmGain.connect(noteGain);
    noteGain.connect(master);

    osc.start(now);
    harmOsc.start(now);
    osc.stop(now + decay + 0.05);
    harmOsc.stop(now + decay + 0.05);
  }, []);

  const playStoryTheme = useCallback(
    (storyId) => {
      const score = STORY_SCORES[storyId] || STORY_SCORES['bella-bestia'];
      activeStoryRef.current = storyId;
      setCurrentTrackLabel(score.label);

      if (globalMuted) {
        stopInternal(true);
        return;
      }

      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      const graph = ensureAudioGraph();
      if (!graph) return;
      const { ctx, master } = graph;

      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      master.gain.linearRampToValueAtTime(0.68, now + 0.7);

      stepIndexRef.current = 0;
      setIsPlaying(true);

      const playStep = () => {
        const step = score.steps[stepIndexRef.current % score.steps.length];
        stepIndexRef.current += 1;

        if (step.bass) {
          triggerNote(ctx, master, step.bass, true);
        }
        if (step.notes && step.notes.length > 0) {
          step.notes.forEach((freq) => triggerNote(ctx, master, freq, false));
        }
      };

      playStep();
      timerRef.current = setInterval(playStep, score.stepMs);
    },
    [ensureAudioGraph, globalMuted, stopInternal, triggerNote]
  );

  const toggleStoryMusic = useCallback(() => {
    if (isPlaying) {
      stopInternal(false);
    } else if (activeStoryRef.current && !globalMuted) {
      playStoryTheme(activeStoryRef.current);
    }
  }, [globalMuted, isPlaying, playStoryTheme, stopInternal]);

  // Si el usuario silencia el audio global, detiene la melodía de inmediato
  useEffect(() => {
    if (globalMuted && isPlaying) {
      stopInternal(false);
    }
  }, [globalMuted, isPlaying, stopInternal]);

  useEffect(() => {
    return () => {
      stopInternal(true);
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, [stopInternal]);

  return {
    isPlaying,
    currentTrackLabel,
    playStoryTheme,
    stopStoryTheme: stopInternal,
    toggleStoryMusic,
  };
}

