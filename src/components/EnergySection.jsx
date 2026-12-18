import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flame, Sparkles, Zap } from 'lucide-react';
import { CONTENT } from '../data/content';

export function EnergySection({ sfx }) {
  const { energy, palette } = CONTENT;
  const [tapCount, setTapCount] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [poppedIds, setPoppedIds] = useState([]);
  const [pulseKey, setPulseKey] = useState(0);

  const fireConfetti = useCallback(
    (clientX, clientY, isBig = false) => {
      const origin =
        typeof clientX === 'number' && typeof clientY === 'number' && window.innerWidth > 0
          ? {
              x: Math.min(Math.max(clientX / window.innerWidth, 0.1), 0.9),
              y: Math.min(Math.max(clientY / window.innerHeight, 0.15), 0.85),
            }
          : { x: 0.5, y: 0.55 };

      confetti({
        particleCount: isBig ? 48 : 24,
        spread: isBig ? 85 : 62,
        startVelocity: isBig ? 34 : 26,
        scalar: isBig ? 0.95 : 0.82,
        ticks: 130,
        gravity: 0.95,
        origin,
        colors: palette.confettiWarm,
        disableForReducedMotion: true,
      });
    },
    [palette.confettiWarm]
  );

  const advanceEnergy = (event, mode = 'boom') => {
    const nextCount = tapCount + 1;
    const isSupernova = nextCount % 5 === 0;

    setTapCount(nextCount);
    setPhraseIndex((prev) => (prev + 1) % energy.phrases.length);
    setPulseKey((k) => k + 1);

    if (mode === 'boom') {
      sfx.playBoomSoft();
      sfx.vibrate(isSupernova ? [20, 35, 30] : 22);
    } else {
      sfx.playSparkle();
      sfx.vibrate(14);
    }

    const rect = event?.currentTarget?.getBoundingClientRect?.();
    const cx =
      event?.clientX || (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
    const cy =
      event?.clientY || (rect ? rect.top + rect.height / 2 : window.innerHeight / 2);

    fireConfetti(cx, cy, isSupernova || mode === 'boom');
  };

  const handlePopBubble = (bubbleId, event) => {
    if (poppedIds.includes(bubbleId)) return;
    setPoppedIds((prev) => [...prev, bubbleId]);
    advanceEnergy(event, 'sparkle');

    // La burbuja vuelve a aparecer suavemente para seguir jugando
    setTimeout(() => {
      setPoppedIds((prev) => prev.filter((id) => id !== bubbleId));
    }, 2400);
  };

  const isSupernovaHit = tapCount > 0 && tapCount % 5 === 0;
  const activePhrase =
    tapCount === 0
      ? energy.phrases[0]
      : isSupernovaHit
        ? energy.supernovaMessage
        : energy.phrases[phraseIndex];

  return (
    <section id="energia" className="relative px-5 py-24">
      <div className="mx-auto max-w-md">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-warm-gold uppercase">
            <Sparkles className="h-3 w-3" />
            {energy.eyebrow}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-normal text-warm-cream sm:text-4xl">
            {energy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-warm-cream/75">
            {energy.subtitle}
          </p>
        </motion.div>

        {/* Escenario interactivo: Botón explosivo + burbujas flotantes */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-9 overflow-hidden rounded-[2rem] border border-warm-peach/20 bg-gradient-to-b from-[#2A1722]/75 via-[#1F121C]/80 to-[#140E1A]/85 p-5 shadow-[0_24px_60px_rgba(255,125,107,0.16)] backdrop-blur-md"
        >
          {/* Contador discreto superior */}
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-mono uppercase tracking-[0.16em] text-warm-peach/80">
              {energy.bubbleHint}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-warm-gold/30 bg-warm-gold/10 px-2.5 py-0.5 font-mono text-warm-gold">
              <Zap className="h-3 w-3" />
              {tapCount}
            </span>
          </div>

          {/* Campo de burbujas + Botón central */}
          <div className="relative mt-3 flex h-[285px] w-full items-center justify-center select-none">
            {/* Onda expansiva en cada pulsación (solo scale y opacity) */}
            <AnimatePresence>
              {pulseKey > 0 && (
                <motion.span
                  key={pulseKey}
                  aria-hidden="true"
                  initial={{ scale: 0.65, opacity: 0.7 }}
                  animate={{ scale: 2.1, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute h-36 w-36 rounded-full border-2 border-warm-gold/60 will-change-[transform,opacity]"
                />
              )}
            </AnimatePresence>

            {/* Burbujas flotantes reventables */}
            {energy.bubbles.map((bubble) => {
              const isPopped = poppedIds.includes(bubble.id);
              return (
                <div
                  key={bubble.id}
                  className="absolute z-10"
                  style={{
                    left: `${bubble.x}%`,
                    top: `${bubble.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <AnimatePresence>
                    {!isPopped && (
                      <motion.button
                        type="button"
                        onClick={(e) => handlePopBubble(bubble.id, e)}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                          scale: 1,
                          opacity: 1,
                          y: [0, -8, 0],
                        }}
                        exit={{
                          scale: 1.5,
                          opacity: 0,
                          transition: { duration: 0.2 },
                        }}
                        transition={{
                          scale: { type: 'spring', stiffness: 260, damping: 18 },
                          opacity: { duration: 0.35 },
                          y: {
                            duration: 3.4 + bubble.delay,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: bubble.delay,
                          },
                        }}
                        whileTap={{ scale: 0.85 }}
                        style={{ width: bubble.size, height: bubble.size }}
                        className="flex items-center justify-center rounded-full border border-warm-gold/40 bg-gradient-to-br from-warm-gold/25 via-warm-coral/25 to-warm-rose/25 text-[11px] font-medium text-warm-cream shadow-[0_0_20px_rgba(255,173,133,0.2)] backdrop-blur-sm will-change-transform active:border-warm-gold"
                      >
                        {bubble.label}
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* Botón principal "Modo explosivo" */}
            <motion.button
              type="button"
              onClick={(e) => advanceEnergy(e, 'boom')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.91 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              className="relative z-20 flex h-40 w-40 flex-col items-center justify-center rounded-full border-2 border-warm-cream/40 bg-gradient-to-br from-warm-gold via-warm-coral to-warm-rose p-4 text-center text-midnight-950 shadow-[0_14px_45px_rgba(255,125,107,0.48)] will-change-transform focus:outline-none focus-visible:ring-4 focus-visible:ring-warm-gold/50"
            >
              {/* Halo pulsante suave detrás */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-10 rounded-full bg-gradient-to-br from-warm-gold/35 to-warm-rose/30"
                animate={{ scale: [1, 1.1, 1], opacity: [0.45, 0.75, 0.45] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              />
              <Flame className="h-6 w-6 text-midnight-950/90" />
              <span className="mt-1.5 font-serif text-base font-semibold leading-tight">
                {energy.buttonLabel}
              </span>
              <span className="mt-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-midnight-950/75">
                {energy.buttonSublabel}
              </span>
            </motion.button>
          </div>

          {/* Tarjeta de cumplido dinámico */}
          <div className="relative mt-2 min-h-[104px] rounded-2xl border border-warm-peach/20 bg-midnight-950/55 px-4 py-4 text-center flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${tapCount}-${isSupernovaHit}`}
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                className="flex flex-col items-center"
              >
                {isSupernovaHit && (
                  <span className="mb-1.5 inline-flex items-center gap-1 rounded-full bg-warm-gold/20 px-2.5 py-0.5 font-mono text-[10px] font-medium text-warm-gold uppercase tracking-wider">
                    <Sparkles className="h-3 w-3" />
                    x{tapCount} · {energy.counterLabel}
                  </span>
                )}
                <p className="font-serif text-[1.08rem] italic leading-relaxed text-warm-cream">
                  “{activePhrase}”
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

