import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookImage, Heart, Music, Pause, Play, SkipForward } from 'lucide-react';
import { CONTENT } from '../data/content';
import { useBackgroundPlaylist } from '../hooks/useBackgroundPlaylist';

export function getAlbumWidgetPhotos() {
  const list = [];
  for (const moment of CONTENT.album.moments) {
    if (Array.isArray(moment.gallery) && moment.gallery.length > 0) {
      for (const item of moment.gallery) {
        if (!item?.src) continue;
        list.push({
          src: item.src,
          caption: item.caption || moment.title,
          date: moment.dateStamp || moment.date,
          momentTitle: moment.title,
        });
      }
    } else if (moment.image) {
      list.push({
        src: moment.image,
        caption: moment.title,
        date: moment.dateStamp || moment.date,
        momentTitle: moment.title,
      });
    }
  }
  return list;
}

/**
 * WidgetFrameView (#/widget)
 * -------------------------------------------------------------------------
 * Vista ampliada del Widget: muestra fotos aleatorias del álbum rotando
 * cada 18 segundos (o al tocar la foto) y reproduce aleatoriamente las
 * canciones de `CONTENT.playlist` en bucle continuo sin repetir la anterior.
 */
export function WidgetFrameView({ onOpenAlbum }) {
  const photos = useMemo(() => getAlbumWidgetPhotos(), []);
  const [index, setIndex] = useState(() =>
    photos.length > 0 ? Math.floor(Math.random() * photos.length) : 0
  );

  // Música aleatoria exclusiva de la vista ampliada del widget
  const bgm = useBackgroundPlaylist(CONTENT.playlist, {
    enabled: true,
    globalMuted: false,
  });

  const pickNextRandom = useCallback(() => {
    if (photos.length <= 1) return;
    setIndex((prev) => {
      let next = prev;
      while (next === prev) {
        next = Math.floor(Math.random() * photos.length);
      }
      return next;
    });
  }, [photos.length]);

  useEffect(() => {
    if (photos.length <= 1) return undefined;
    const timer = setInterval(pickNextRandom, 18000);
    return () => clearInterval(timer);
  }, [photos.length, pickNextRandom]);

  const current = photos[index];

  if (!current) {
    return (
      <div className="flex h-[100dvh] w-screen items-center justify-center bg-[#120B09] p-6 text-center text-[#F5EBD8]">
        <p className="font-serif text-lg">Aún no hay fotos en el álbum.</p>
      </div>
    );
  }

  return (
    <div
      onClick={pickNextRandom}
      className="relative h-[100dvh] w-screen overflow-hidden bg-[#120B09] select-none cursor-pointer"
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={current.src}
          src={current.src}
          alt={current.caption}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Degradados sutiles arriba y abajo para legibilidad */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/82"
      />

      {/* Sello de fecha arriba izquierda */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 rounded-full border border-white/25 bg-black/40 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-[#F5E3C3] backdrop-blur-md">
        {current.date}
      </div>

      {/* Acceso discreto arriba derecha para abrir el álbum completo */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenAlbum();
        }}
        aria-label="Abrir álbum completo"
        className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/45 text-[#F5DB9F] backdrop-blur-md"
      >
        <BookImage className="h-3.5 w-3.5" />
      </button>

      {/* Pie del widget: frase + Aishiteru + mini control de canción aleatoria */}
      <div className="absolute inset-x-0 bottom-0 p-4 text-left">
        <div className="pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.caption}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
            >
              <p className="font-serif text-lg leading-snug text-[#FFF6EB] drop-shadow">
                {current.caption}
              </p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[11px] text-[#E6D3B5]/85">
                  {current.momentTitle}
                </span>
                <span className="inline-flex items-center gap-1 font-serif text-xs italic text-[#DBEAFE]">
                  {CONTENT.meta.signatureWord}
                  <Heart className="h-3 w-3 fill-[#60A5FA] text-[#93C5FD]" />
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mini reproductor aleatorio discreto */}
        {bgm.currentTrack && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-3 inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-black/50 px-2.5 py-1.5 text-[11px] text-[#F5EBD8] backdrop-blur-md"
          >
            <button
              type="button"
              onClick={bgm.togglePlay}
              aria-label={bgm.isPlaying ? 'Pausar música' : 'Reproducir música'}
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-warm-gold/25 text-warm-gold"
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
                <Music className="h-3 w-3 shrink-0 text-slate-300" />
              )}

              <span className="max-w-[165px] truncate font-medium">
                {bgm.needsGesture && !bgm.userPaused
                  ? 'Toca para escuchar'
                  : bgm.currentTrack.title}
              </span>
            </div>

            <button
              type="button"
              onClick={bgm.playNextRandom}
              aria-label="Siguiente canción aleatoria"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-200 hover:text-warm-gold"
            >
              <SkipForward className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
