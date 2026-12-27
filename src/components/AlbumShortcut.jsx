import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookImage, Smartphone } from 'lucide-react';
import { CONTENT } from '../data/content';

export function AlbumShortcut({ sfx, isAlbumOpen, onToggleAlbum, onOpenWidgetGuide }) {
  const count = CONTENT.album.moments.length;
  const label = CONTENT.meta.albumShortcutLabel || 'Álbum';

  const handleAlbumClick = () => {
    sfx.playSoftPop(isAlbumOpen ? 0.94 : 1.12);
    sfx.vibrate(10);
    onToggleAlbum();
  };

  const handleWidgetClick = () => {
    sfx.playSoftPop(1.08);
    sfx.vibrate(10);
    onOpenWidgetGuide();
  };

  return (
    <div className="fixed top-4 left-3 z-50 flex items-center gap-1.5">
      <motion.button
        type="button"
        onClick={handleAlbumClick}
        whileTap={{ scale: 0.92 }}
        aria-label={isAlbumOpen ? CONTENT.meta.backToStoryLabel : `Abrir ${label}`}
        className={`flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-medium shadow-lg backdrop-blur-md transition-colors ${
          isAlbumOpen
            ? 'border-[#D4AF6A]/60 bg-[#261613]/85 text-[#F5E3C3] hover:border-[#D4AF6A]'
            : 'border-white/15 bg-midnight-950/65 text-slate-200 hover:border-warm-peach/45 hover:text-warm-cream'
        }`}
      >
        {isAlbumOpen ? (
          <>
            <ArrowLeft className="h-3.5 w-3.5 text-[#D4AF6A]" />
            <span className="tracking-wide">Historia</span>
          </>
        ) : (
          <>
            <BookImage className="h-3.5 w-3.5 text-warm-gold" />
            <span className="tracking-wide">{label}</span>
            <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-warm-gold/20 px-1 font-mono text-[10px] font-semibold text-warm-gold">
              {count}
            </span>
          </>
        )}
      </motion.button>

      <motion.button
        type="button"
        onClick={handleWidgetClick}
        whileTap={{ scale: 0.92 }}
        aria-label="Cómo agregar el Widget de fotos al teléfono"
        className={`flex items-center gap-1.5 rounded-full border px-2.5 py-2 text-xs font-medium shadow-lg backdrop-blur-md transition-colors ${
          isAlbumOpen
            ? 'border-[#D4AF6A]/40 bg-[#261613]/80 text-[#E6D3B5] hover:border-[#D4AF6A]'
            : 'border-white/15 bg-midnight-950/65 text-slate-200 hover:border-[#60A5FA]/55 hover:text-[#DBEAFE]'
        }`}
      >
        <Smartphone className="h-3.5 w-3.5 text-[#93C5FD]" />
        <span className="tracking-wide">Widget</span>
      </motion.button>
    </div>
  );
}
