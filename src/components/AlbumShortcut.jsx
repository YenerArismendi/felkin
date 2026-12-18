import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { CONTENT } from '../data/content';

export function AlbumShortcut({ sfx }) {
  const [isInAlbum, setIsInAlbum] = useState(false);
  const count = CONTENT.album.moments.length;
  const label = CONTENT.meta.albumShortcutLabel || 'Álbum';

  useEffect(() => {
    const albumEl = document.getElementById('album');
    if (!albumEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInAlbum(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(albumEl);
    return () => observer.disconnect();
  }, []);

  const handleGoToAlbum = () => {
    sfx.playSoftPop(1.12);
    sfx.vibrate(10);
    const albumEl = document.getElementById('album');
    if (albumEl) {
      albumEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="fixed top-4 left-4 z-50">
      <motion.button
        type="button"
        onClick={handleGoToAlbum}
        whileTap={{ scale: 0.92 }}
        aria-label={`Ir directamente a ${label}`}
        className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium shadow-lg backdrop-blur-md transition-colors ${
          isInAlbum
            ? 'border-warm-gold/55 bg-warm-gold/15 text-warm-gold'
            : 'border-white/15 bg-midnight-950/65 text-slate-200 hover:border-warm-peach/45 hover:text-warm-cream'
        }`}
      >
        <Camera className="h-3.5 w-3.5 text-warm-gold" />
        <span className="tracking-wide">{label}</span>
        <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-warm-gold/20 px-1 font-mono text-[10px] font-semibold text-warm-gold">
          {count}
        </span>
      </motion.button>
    </div>
  );
}

