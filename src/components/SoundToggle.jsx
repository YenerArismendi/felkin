import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { CONTENT } from '../data/content';

export function SoundToggle({ isMuted, isUnlocked, onToggle }) {
  const { soundLabels } = CONTENT.meta;

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      <motion.button
        type="button"
        onClick={onToggle}
        whileTap={{ scale: 0.92 }}
        aria-label={isMuted ? soundLabels.off : soundLabels.on}
        aria-pressed={!isMuted}
        className="group flex items-center gap-2 rounded-full border border-white/15 bg-midnight-950/65 px-3.5 py-2 text-xs font-medium text-slate-200 shadow-lg backdrop-blur-md transition-colors hover:border-warm-peach/40 hover:text-warm-cream"
      >
        <span className="relative flex h-4 w-4 items-center justify-center">
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5 text-slate-400" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-warm-gold" />
          )}
        </span>

        <span className="tracking-wide">
          {isMuted ? soundLabels.off : isUnlocked ? soundLabels.on : 'SFX'}
        </span>

        {/* Pequeñas barras animadas (solo scaleY para 60fps) */}
        {!isMuted && (
          <span className="flex items-end gap-[2px] h-2.5 ml-0.5" aria-hidden="true">
            {[0, 1, 2].map((bar) => (
              <motion.span
                key={bar}
                className="w-[2px] h-full origin-bottom rounded-full bg-warm-peach/80"
                animate={{
                  scaleY: isUnlocked ? [0.35, 1, 0.45] : [0.35, 0.55, 0.35],
                }}
                transition={{
                  duration: 1.1 + bar * 0.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: bar * 0.15,
                }}
              />
            ))}
          </span>
        )}
      </motion.button>
    </div>
  );
}

