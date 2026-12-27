import React from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, SkipForward } from 'lucide-react';

/**
 * MusicBar
 * -------------------------------------------------------------------------
 * Cápsula flotante discreta en la esquina inferior izquierda que muestra la
 * canción aleatoria que suena de fondo y permite pausar o cambiar a otra
 * canción al azar.
 */
export function MusicBar({ bgm, isMuted, isAlbumOpen, sfx }) {
  if (!bgm.currentTrack || isMuted) return null;

  return (
    <div className="fixed bottom-4 left-3 z-40 max-w-[calc(100vw-24px)]">
      <div
        className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] shadow-xl backdrop-blur-md transition-colors ${
          isAlbumOpen
            ? 'border-[#D4AF6A]/40 bg-[#221310]/85 text-[#F5E3C3]'
            : 'border-white/15 bg-midnight-950/75 text-slate-200'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            sfx.playSoftPop(1.04);
            bgm.togglePlay();
          }}
          aria-label={bgm.isPlaying ? 'Pausar música de fondo' : 'Reproducir música de fondo'}
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-warm-gold/20 text-warm-gold"
        >
          {bgm.isPlaying ? (
            <Pause className="h-3 w-3" />
          ) : (
            <Play className="h-3 w-3 ml-0.5" />
          )}
        </button>

        <div className="flex min-w-0 items-center gap-1.5">
          {bgm.isPlaying ? (
            <span className="flex h-2.5 shrink-0 items-end gap-[2px]" aria-hidden="true">
              {[0, 1, 2].map((b) => (
                <motion.span
                  key={b}
                  className="h-full w-[2px] origin-bottom rounded-full bg-warm-gold"
                  animate={{ scaleY: [0.3, 1, 0.4] }}
                  transition={{
                    duration: 0.85 + b * 0.18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </span>
          ) : (
            <Music className="h-3 w-3 shrink-0 text-slate-400" />
          )}

          <span className="max-w-[148px] truncate font-medium">
            {bgm.needsGesture && !bgm.userPaused
              ? 'Toca para escuchar música'
              : bgm.currentTrack.title}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            sfx.playSoftPop(1.12);
            sfx.vibrate(8);
            bgm.playNextRandom();
          }}
          aria-label="Cambiar a otra canción aleatoria"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 hover:border-warm-gold/50 hover:text-warm-gold"
        >
          <SkipForward className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

