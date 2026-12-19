import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { CONTENT } from '../data/content';

// Partículas serenas y ultra-lentas (posiciones deterministas para evitar saltos)
const CALM_MOTES = [
  { id: 1, x: '14%', y: '18%', size: 3, duration: 9, delay: 0 },
  { id: 2, x: '82%', y: '22%', size: 2.5, duration: 11, delay: 1.2 },
  { id: 3, x: '28%', y: '72%', size: 2, duration: 10, delay: 2.4 },
  { id: 4, x: '74%', y: '66%', size: 3.5, duration: 12, delay: 0.7 },
  { id: 5, x: '52%', y: '14%', size: 2, duration: 8.5, delay: 1.8 },
  { id: 6, x: '88%', y: '48%', size: 2.5, duration: 10.5, delay: 3.1 },
  { id: 7, x: '18%', y: '46%', size: 2, duration: 9.5, delay: 0.4 },
];

export function HeroSection({ sfx }) {
  const { hero } = CONTENT;
  const [tapCount, setTapCount] = useState(0);
  const [sparks, setSparks] = useState([]);
  const hasScrolledSparkedRef = useRef(false);

  const spawnGuidingSpark = () => {
    const id = Date.now() + Math.random();
    setSparks((prev) => [...prev.slice(-3), id]);
    setTimeout(() => {
      setSparks((prev) => prev.filter((item) => item !== id));
    }, 1500);
  };

  const handleHeroTap = () => {
    sfx.playSoftPop(1 + (tapCount % 3) * 0.08);
    sfx.vibrate(10);
    setTapCount((c) => c + 1);
    spawnGuidingSpark();
  };

  // Al iniciar el primer deslizamiento desde el Hero, lanza una chispa sutil
  useEffect(() => {
    const onScroll = () => {
      if (!hasScrolledSparkedRef.current && window.scrollY > 28) {
        hasScrolledSparkedRef.current = true;
        sfx.playSoftPop(1.05);
        spawnGuidingSpark();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sfx]);

  const activeReply =
    tapCount > 0 ? hero.sparkReplies[(tapCount - 1) % hero.sparkReplies.length] : null;

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-between px-6 pt-20 pb-10 text-center overflow-hidden"
    >
      {/* Halo que respira lentamente (solo transform y opacity) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(148, 163, 184, 0.14) 0%, rgba(30, 41, 66, 0.16) 45%, transparent 72%)',
        }}
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.55, 0.85, 0.55],
        }}
        transition={{
          duration: 7.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Partículas flotantes lentas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {CALM_MOTES.map((mote) => (
          <motion.span
            key={mote.id}
            className="absolute rounded-full bg-slate-200/50"
            style={{
              left: mote.x,
              top: mote.y,
              width: mote.size,
              height: mote.size,
            }}
            animate={{
              y: [0, -22, 0],
              opacity: [0.15, 0.65, 0.15],
            }}
            transition={{
              duration: mote.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: mote.delay,
            }}
          />
        ))}
      </div>

      {/* Eyebrow superior + sello personal de los dos */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-4 flex flex-col items-center gap-2"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-midnight-900/60 px-3.5 py-1 font-mono text-[10px] tracking-[0.22em] text-slate-300 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-warm-gold" />
          {hero.eyebrow}
        </span>
        <span className="font-mono text-[10px] tracking-[0.18em] text-warm-peach/75">
          {CONTENT.meta.sealText}
        </span>
      </motion.div>

      {/* Bloque central interactivo */}
      <div className="relative z-10 my-auto flex max-w-sm flex-col items-center">
        <motion.button
          type="button"
          onClick={handleHeroTap}
          whileTap={{ scale: 0.985 }}
          className="group relative flex flex-col items-center rounded-3xl px-4 py-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-warm-peach/60"
        >
          {/* Destello cálido suave detrás del texto al tocar */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl"
            style={{
              background:
                'radial-gradient(circle at 50% 55%, rgba(246, 196, 109, 0.2) 0%, transparent 70%)',
            }}
            animate={{
              opacity: tapCount > 0 ? 0.9 : 0,
              scale: tapCount > 0 ? 1.05 : 0.9,
            }}
            transition={{ duration: 0.6 }}
          />

          {/* Firma poética "Aishiteru" con resplandor sutil */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-5 flex items-center gap-3"
          >
            <span className="h-[1px] w-7 bg-gradient-to-r from-transparent to-warm-gold/60" />
            <motion.span
              animate={{
                opacity: tapCount > 0 ? [0.9, 1, 0.9] : [0.75, 0.98, 0.75],
              }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="font-serif text-xl italic tracking-[0.14em] text-transparent bg-clip-text bg-gradient-to-r from-[#93C5FD] via-warm-cream to-warm-gold drop-shadow-[0_0_16px_rgba(246,196,109,0.28)]"
            >
              {CONTENT.meta.signatureWord}
            </motion.span>
            <span className="h-[1px] w-7 bg-gradient-to-l from-transparent to-warm-gold/60" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative font-serif text-[2.25rem] leading-[1.12] font-light tracking-tight text-slate-100 sm:text-[2.65rem]"
          >
            <span className="block text-slate-300/90">{hero.headlineTop}</span>
            <span className="mt-1 block italic font-normal text-white">
              {hero.headlineAccent}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-5 max-w-[30ch] text-sm leading-relaxed text-slate-400"
          >
            {hero.subtitle}
          </motion.p>

          {/* Píldora de invitación táctil / respuesta tras tocar */}
          <div className="relative mt-7 h-8 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {activeReply ? (
                <motion.span
                  key={tapCount}
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-warm-gold/30 bg-warm-gold/10 px-3.5 py-1 text-xs font-medium text-warm-gold"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {activeReply}
                </motion.span>
              ) : (
                <motion.span
                  key="prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.7 }}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400/90 group-hover:text-warm-peach transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5 text-warm-gold/80" />
                  {hero.tapPrompt}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.button>

        {/* Chispa guía animada que baja hacia el indicador de scroll */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative h-14 w-16 flex justify-center"
        >
          <AnimatePresence>
            {sparks.map((id) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: -12, scale: 0.4 }}
                animate={{ opacity: [0, 1, 0.9, 0], y: 78, scale: [0.5, 1.25, 0.7] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-0 flex flex-col items-center"
              >
                <span className="h-3 w-3 rounded-full bg-warm-gold shadow-[0_0_18px_rgba(246,196,109,0.95)]" />
                <span className="h-10 w-[2px] -mt-1 bg-gradient-to-b from-warm-gold via-warm-peach/60 to-transparent" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Indicador animado para deslizar hacia abajo */}
      <motion.a
        href="#contraste"
        onClick={() => {
          sfx.playSoftPop(1.1);
          spawnGuidingSpark();
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="relative z-10 flex flex-col items-center gap-2 text-slate-400 hover:text-warm-peach transition-colors"
      >
        <span className="font-mono text-[10px] tracking-[0.24em] uppercase">
          {hero.scrollCue}
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-8 w-5 items-start justify-center rounded-full border border-slate-600/70 p-1"
        >
          <span className="h-1.5 w-1 rounded-full bg-warm-gold/90" />
        </motion.div>
        <ChevronDown className="h-4 w-4 text-slate-500 -mt-1" />
      </motion.a>
    </section>
  );
}

