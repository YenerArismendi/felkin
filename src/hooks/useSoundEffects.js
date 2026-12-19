import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/**
 * useSoundEffects
 * -------------------------------------------------------------------------
 * Sintetizador minimalista con Web Audio API (sin archivos .mp3 externos)
 * + feedback háptico seguro con navigator.vibrate.
 *
 * Respeta las políticas de autoplay en navegadores móviles:
 * el AudioContext se crea/desbloquea únicamente tras el primer gesto real
 * del usuario y permanece activado salvo que el usuario lo silencie.
 */
export function useSoundEffects() {
  const audioCtxRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const isMutedRef = useRef(isMuted);
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    if (ctx.state === 'running' && !isUnlocked) {
      setIsUnlocked(true);
    }

    return ctx;
  }, [isUnlocked]);

  // Desbloqueo silencioso en el primer toque/clic del usuario en móvil o desktop
  useEffect(() => {
    const handleFirstGesture = () => {
      const ctx = ensureContext();
      if (ctx) {
        if (ctx.state === 'suspended') {
          ctx
            .resume()
            .then(() => setIsUnlocked(true))
            .catch(() => {});
        } else {
          setIsUnlocked(true);
        }
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true, passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [ensureContext]);

  // Limpieza al desmontar
  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const vibrate = useCallback((pattern = 12) => {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignorar si el navegador restringe vibración
      }
    }
  }, []);

  /**
   * 1. playSoftPop()
   * Burbuja delicada tipo gota de cristal para tocar elementos o deslizar cartas.
   */
  const playSoftPop = useCallback(
    (pitchMultiplier = 1) => {
      if (isMutedRef.current) return;
      const ctx = ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      const baseFreq = 390 * pitchMultiplier;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.65, now + 0.065);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.25, now + 0.13);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.15);
    },
    [ensureContext]
  );

  /**
   * 2. playSparkle()
   * Arpegio brillante y cálido (pentatónica mayor) para cumplidos y chispas.
   */
  const playSparkle = useCallback(() => {
    if (isMutedRef.current) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Notas C6, E6, G6, B6, D7 (brillante y etéreo)
    const notes = [1046.5, 1318.51, 1567.98, 1975.53];

    notes.forEach((freq, i) => {
      const start = now + i * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.065 - i * 0.008, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + 0.45);
    });
  }, [ensureContext]);

  /**
   * 3. playBoomSoft()
   * Golpe cálido y juguetón + destello ascendente para su lado "explosivo".
   */
  const playBoomSoft = useCallback(() => {
    if (isMutedRef.current) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Capa 1: Sub-thump cálido y redondeado (nada agresivo)
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(165, now);
    subOsc.frequency.exponentialRampToValueAtTime(52, now + 0.22);

    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.linearRampToValueAtTime(0.22, now + 0.015);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 0.28);

    // Capa 2: Chirp divertido y luminoso encima
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = 'triangle';
    popOsc.frequency.setValueAtTime(440, now + 0.03);
    popOsc.frequency.exponentialRampToValueAtTime(980, now + 0.14);

    popGain.gain.setValueAtTime(0.0001, now + 0.03);
    popGain.gain.linearRampToValueAtTime(0.075, now + 0.055);
    popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    popOsc.connect(popGain);
    popGain.connect(ctx.destination);
    popOsc.start(now + 0.03);
    popOsc.stop(now + 0.26);
  }, [ensureContext]);

  /**
   * 4. playChime()
   * Acorde cálido y sereno (Fmaj7 arpegiado) para el cierre emocional.
   */
  const playChime = useCallback(() => {
    if (isMutedRef.current) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // F4, A4, C5, E5, G5 — acorde cálido, sereno y resolutivo
    const chord = [349.23, 440.0, 523.25, 659.25, 783.99];

    chord.forEach((freq, i) => {
      const start = now + i * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      // Ligero vibrato orgánico al desvanecerse
      osc.detune.setValueAtTime(i % 2 === 0 ? -3 : 3, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.065, start + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.45);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + 1.5);
    });
  }, [ensureContext]);

  /**
   * 5. playHeartbeat()
   * Doble latido cálido y grave ("lub-dub") para la sección del pulso a 100.
   */
  const playHeartbeat = useCallback(() => {
    if (isMutedRef.current) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const beats = [
      { offset: 0, startFreq: 92, endFreq: 42, peak: 0.22 },
      { offset: 0.16, startFreq: 78, endFreq: 38, peak: 0.16 },
    ];

    beats.forEach(({ offset, startFreq, endFreq, peak }) => {
      const t = now + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(startFreq, t);
      osc.frequency.exponentialRampToValueAtTime(endFreq, t + 0.13);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(peak, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.18);
    });
  }, [ensureContext]);

  /**
   * 6. playPageTurn()
   * Susurro suave y realista de hoja gruesa de álbum al pasar de página.
   */
  const playPageTurn = useCallback(() => {
    if (isMutedRef.current) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = 0.24;
    const sampleCount = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Ruido suave moldeado para imitar fricción delicada de papel grueso
    for (let i = 0; i < sampleCount; i += 1) {
      const env = Math.sin((i / sampleCount) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.4, now);
    filter.frequency.setValueAtTime(750, now);
    filter.frequency.exponentialRampToValueAtTime(1650, now + duration * 0.55);
    filter.frequency.exponentialRampToValueAtTime(620, now + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + duration + 0.02);
  }, [ensureContext]);

  const toggleMute = useCallback(() => {
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted) {
      const ctx = ensureContext();
      if (ctx) {
        setIsUnlocked(true);
        // Pequeña confirmación sonora al reactivar
        setTimeout(() => {
          playSoftPop(1.15);
        }, 30);
      }
    }
  }, [ensureContext, playSoftPop]);

  return useMemo(
    () => ({
      isMuted,
      isUnlocked,
      toggleMute,
      vibrate,
      playSoftPop,
      playSparkle,
      playBoomSoft,
      playChime,
      playHeartbeat,
      playPageTurn,
    }),
    [
      isMuted,
      isUnlocked,
      toggleMute,
      vibrate,
      playSoftPop,
      playSparkle,
      playBoomSoft,
      playChime,
      playHeartbeat,
      playPageTurn,
    ]
  );
}

