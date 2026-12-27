import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * useBackgroundPlaylist
 * -------------------------------------------------------------------------
 * Reproductor aleatorio de fondo para toda la página:
 *  - Al abrir la página, elige una canción al azar de `tracks`.
 *  - Intenta sonar de inmediato; si el navegador móvil bloquea autoplay,
 *    arranca automáticamente en el primer toque/clic del usuario.
 *  - Reutiliza un único elemento HTMLAudioElement para que en iPhone Safari
 *    el cambio automático a la siguiente canción aleatoria (`ended`) funcione
 *    sin requerir otro toque.
 *  - Soporta `suspend(key)` / `resume(key)` para pausarse automáticamente
 *    cuando se abre un collage o un cuento con su propia música.
 */
export function useBackgroundPlaylist(tracks, { enabled = true, globalMuted = false } = {}) {
  const audioRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const tracksRef = useRef(tracks);
  const currentIdxRef = useRef(
    tracks.length > 0 ? Math.floor(Math.random() * tracks.length) : 0
  );
  const userPausedRef = useRef(false);
  const globalMutedRef = useRef(globalMuted);
  const enabledRef = useRef(enabled);
  const suspendedKeysRef = useRef(new Set());
  const pendingUnlockRef = useRef(false);

  const [currentTrack, setCurrentTrack] = useState(
    () => tracks[currentIdxRef.current] || null
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);

  tracksRef.current = tracks;
  globalMutedRef.current = globalMuted;
  enabledRef.current = enabled;

  const clearFade = () => {
    if (fadeTimerRef.current) {
      clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  };

  const fadeTo = useCallback((audio, targetVol, onDone) => {
    clearFade();
    const startVol = typeof audio.volume === 'number' ? audio.volume : targetVol;
    let step = 0;
    const totalSteps = 10;

    fadeTimerRef.current = setInterval(() => {
      step += 1;
      const nextVol = startVol + ((targetVol - startVol) * step) / totalSteps;
      try {
        audio.volume = Math.min(1, Math.max(0, nextVol));
      } catch {
        // iOS Safari mantiene volume en solo lectura
      }
      if (step >= totalSteps) {
        clearFade();
        onDone?.();
      }
    }, 35);
  }, []);

  const canPlayNow = useCallback(() => {
    return (
      enabledRef.current &&
      !globalMutedRef.current &&
      !userPausedRef.current &&
      suspendedKeysRef.current.size === 0 &&
      tracksRef.current.length > 0
    );
  }, []);

  const ensureAudio = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = 'auto';
      audio.playsInline = true;
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const playIndex = useCallback(
    (idx, forceRestart = false) => {
      const list = tracksRef.current;
      if (!list.length || !canPlayNow()) return;

      const audio = ensureAudio();
      if (!audio) return;

      const safeIdx = ((idx % list.length) + list.length) % list.length;
      const track = list[safeIdx];
      currentIdxRef.current = safeIdx;
      setCurrentTrack(track);

      const isSameSrc =
        audio.dataset.trackId === track.id && audio.src && !forceRestart;

      if (!isSameSrc) {
        audio.dataset.trackId = track.id;
        audio.src = track.src;
        audio.currentTime = 0;
      }

      try {
        audio.volume = 0.04;
      } catch {
        // iOS Safari
      }

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            pendingUnlockRef.current = false;
            setNeedsGesture(false);
            setIsPlaying(true);
            fadeTo(audio, 0.34);
          })
          .catch(() => {
            pendingUnlockRef.current = true;
            setNeedsGesture(true);
            setIsPlaying(false);
          });
      }
    },
    [canPlayNow, ensureAudio, fadeTo]
  );

  const playNextRandom = useCallback(() => {
    const list = tracksRef.current;
    if (!list.length) return;
    let nextIdx = currentIdxRef.current;
    if (list.length > 1) {
      while (nextIdx === currentIdxRef.current) {
        nextIdx = Math.floor(Math.random() * list.length);
      }
    }
    userPausedRef.current = false;
    setUserPaused(false);
    playIndex(nextIdx, true);
  }, [playIndex]);

  const pauseSoftly = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      setIsPlaying(false);
      return;
    }
    if (audio.paused) {
      setIsPlaying(false);
      return;
    }
    fadeTo(audio, 0.01, () => {
      audio.pause();
      setIsPlaying(false);
    });
  }, [fadeTo]);

  // Evento `ended`: avanza automáticamente a otra canción aleatoria distinta
  useEffect(() => {
    const audio = ensureAudio();
    if (!audio) return undefined;

    const handleEnded = () => {
      if (!canPlayNow()) return;
      const list = tracksRef.current;
      if (!list.length) return;
      let nextIdx = currentIdxRef.current;
      if (list.length > 1) {
        while (nextIdx === currentIdxRef.current) {
          nextIdx = Math.floor(Math.random() * list.length);
        }
      }
      playIndex(nextIdx, true);
    };

    audio.addEventListener('ended', handleEnded);
    return () => audio.removeEventListener('ended', handleEnded);
  }, [canPlayNow, ensureAudio, playIndex]);

  // Intento inicial al montar + desbloqueo automático en el primer toque móvil
  useEffect(() => {
    if (!enabled) {
      pauseSoftly();
      return undefined;
    }

    if (canPlayNow()) {
      playIndex(currentIdxRef.current, false);
    }

    const handleFirstGesture = () => {
      if (pendingUnlockRef.current && canPlayNow()) {
        playIndex(currentIdxRef.current, false);
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [canPlayNow, enabled, pauseSoftly, playIndex]);

  // Sincronización con el silencio global (SoundToggle)
  useEffect(() => {
    if (globalMuted) {
      pauseSoftly();
    } else if (canPlayNow()) {
      playIndex(currentIdxRef.current, false);
    }
  }, [canPlayNow, globalMuted, pauseSoftly, playIndex]);

  // Limpieza al desmontar
  useEffect(() => {
    return () => {
      clearFade();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      userPausedRef.current = true;
      setUserPaused(true);
      pauseSoftly();
    } else {
      userPausedRef.current = false;
      setUserPaused(false);
      if (canPlayNow()) {
        playIndex(currentIdxRef.current, false);
      }
    }
  }, [canPlayNow, isPlaying, pauseSoftly, playIndex]);

  const suspend = useCallback(
    (key) => {
      suspendedKeysRef.current.add(key);
      pauseSoftly();
    },
    [pauseSoftly]
  );

  const resume = useCallback(
    (key) => {
      suspendedKeysRef.current.delete(key);
      if (canPlayNow()) {
        playIndex(currentIdxRef.current, false);
      }
    },
    [canPlayNow, playIndex]
  );

  return {
    currentTrack,
    isPlaying,
    userPaused,
    needsGesture,
    togglePlay,
    playNextRandom,
    suspend,
    resume,
  };
}

