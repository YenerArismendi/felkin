import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookImage } from 'lucide-react';
import { CONTENT } from '../data/content';

export function AlbumShortcut({ sfx, isAlbumOpen, onToggleAlbum }) {
  const count = CONTENT.album.moments.length;
  const label = CONTENT.meta.albumShortcutLabel || 'Álbum';

  const handleClick = () => {
    sfx.playSoftPop(isAlbumOpen ? 0.94 : 1.12);
    sfx.vibrate(10);
    onToggleAlbum();
  };

  return (
    <div className="fixed top-4 left-4 z-50">
      <motion.button
        type="button"
        onClick={handleClick}
        whileTap={{ scale: 0.92 }}
        aria-label={isAlbumOpen ? CONTENT.meta.backToStoryLabel : `Abrir ${label}`}
        className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium shadow-lg backdrop-blur-md transition-colors ${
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
    </div>
  );
}
