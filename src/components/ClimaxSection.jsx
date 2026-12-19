import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowUp, BookImage, Heart, Sparkles } from 'lucide-react';
import { CONTENT } from '../data/content';

// Desplazamientos seguros para móvil (nunca se sale de la pantalla)
const SHY_OFFSETS = [
  { x: 0, y: 0 },
  { x: 46, y: -16 },
  { x: -50, y: 14 },
  { x: 38, y: 18 },
  { x: 0, y: 0 },
];

export function ClimaxSection({ sfx, onOpenAlbum }) {
  const { climax, palette } = CONTENT;
  const [shyStep, setShyStep] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const fireClimaxConfetti = () => {
    const base = {
      spread: 75,
      ticks: 180,
      gravity: 0.72,
      scalar: 0.95,
      colors: palette.confettiClimax,
      disableForReducedMotion: true,
    };

    confetti({
      ...base,
      particleCount: 45,
      origin: { x: 0.25, y: 0.68 },
      angle: 65,
    });

    confetti({
      ...base,
      particleCount: 45,
      origin: { x: 0.75, y: 0.68 },
      angle: 115,
    });

    setTimeout(() => {
      confetti({
        ...base,
        particleCount: 55,
        spread: 100,
        startVelocity: 28,
        origin: { x: 0.5, y: 0.58 },
      });
    }, 260);
  };

  const handleAccept = () => {
    setAccepted(true);
    sfx.playChime();
    sfx.vibrate([20, 45, 25]);
    fireClimaxConfetti();
  };

  const isShySurrendered = shyStep >= climax.shyLabels.length - 1;

  const handleShyAttempt = () => {
    if (isShySurrendered) {
      handleAccept();
      return;
    }
    sfx.playSoftPop(1.18 + shyStep * 0.06);
    sfx.vibrate(12);
    setShyStep((prev) => Math.min(prev + 1, climax.shyLabels.length - 1));
  };

  const scrollToTop = () => {
    sfx.playSoftPop(0.95);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentOffset = SHY_OFFSETS[shyStep % SHY_OFFSETS.length];

  return (
    <section
      id="cierre"
      className="relative flex min-h-[92svh] flex-col items-center justify-center px-5 pt-20 pb-24 text-center"
    >
      <div className="mx-auto w-full max-w-md">
        <AnimatePresence mode="wait">
          {!accepted ? (
            <motion.div
              key="question-stage"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -12 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[2.2rem] border border-white/12 bg-midnight-950/60 px-6 py-10 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            >
              <span className="font-mono text-[10px] tracking-[0.24em] text-warm-gold uppercase">
                {climax.eyebrow}
              </span>

              {/* Nota final con revelado escalonado */}
              <div className="mt-6 space-y-2">
                {climax.lines.map((line, idx) => (
                  <motion.p
                    key={line}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.75,
                      delay: 0.12 + idx * 0.18,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={
                      idx === climax.lines.length - 1
                        ? 'pt-2 font-serif text-[1.65rem] italic leading-snug text-warm-cream'
                        : 'text-base leading-relaxed text-slate-300'
                    }
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              {/* Separador sutil */}
              <div className="mx-auto my-8 h-[1px] w-16 bg-gradient-to-r from-transparent via-warm-peach/60 to-transparent" />

              <p className="font-mono text-xs text-slate-400">{climax.question}</p>

              {/* Zona de botones interactivos */}
              <div className="mt-6 flex flex-col items-center gap-3.5">
                <motion.button
                  type="button"
                  onClick={handleAccept}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full rounded-2xl bg-gradient-to-r from-warm-gold via-warm-peach to-warm-coral px-6 py-4 text-sm font-semibold text-midnight-950 shadow-[0_12px_35px_rgba(255,145,115,0.42)] will-change-transform"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    {climax.acceptLabel}
                  </span>
                </motion.button>

                {/* Botón travieso con movimiento acotado y seguro */}
                <div className="relative flex h-16 w-full items-center justify-center">
                  <motion.button
                    type="button"
                    onClick={handleShyAttempt}
                    animate={{
                      x: currentOffset.x,
                      y: currentOffset.y,
                    }}
                    transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                    whileTap={{ scale: 0.93 }}
                    className={`rounded-2xl border px-5 py-3 text-xs font-medium transition-colors will-change-transform ${
                      isShySurrendered
                        ? 'border-warm-gold/50 bg-warm-gold/15 text-warm-gold'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    {climax.shyLabels[shyStep]}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="confirmed-stage"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              className="rounded-[2.2rem] border border-warm-gold/35 bg-gradient-to-b from-midnight-900/80 via-[#1E1728]/85 to-[#2A1B24]/85 px-6 py-11 shadow-[0_24px_80px_rgba(246,196,109,0.22)] backdrop-blur-xl"
            >
              <motion.div
                animate={{ scale: [1, 1.09, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-warm-gold/40 bg-gradient-to-br from-warm-gold/25 to-warm-coral/25 text-warm-gold shadow-[0_0_30px_rgba(246,196,109,0.3)]"
              >
                <Heart className="h-7 w-7 fill-warm-gold/80" />
              </motion.div>

              <span className="mt-6 block font-mono text-[10px] tracking-[0.24em] text-warm-gold uppercase">
                {climax.confirmedBadge}
              </span>

              <h3 className="mt-3 font-serif text-3xl italic font-normal text-warm-cream">
                {climax.confirmedTitle}
              </h3>

              <p className="mx-auto mt-4 max-w-[32ch] text-sm leading-relaxed text-slate-200/85">
                {climax.confirmedBody}
              </p>

              <div className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-[#60A5FA]/30 bg-[#60A5FA]/10 px-4 py-1.5">
                <span className="font-serif text-base italic tracking-[0.12em] text-[#DBEAFE]">
                  {CONTENT.meta.signatureWord}
                </span>
                <Heart
                  aria-hidden="true"
                  className="h-3.5 w-3.5 fill-[#60A5FA] text-[#93C5FD]"
                />
              </div>

              <div className="mt-7 flex flex-col items-center gap-3">
                {onOpenAlbum && (
                  <motion.button
                    type="button"
                    onClick={() => {
                      sfx.playSoftPop(1.12);
                      sfx.vibrate(14);
                      onOpenAlbum();
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#D4AF6A] via-warm-peach to-warm-coral px-5 py-3.5 text-xs font-semibold text-midnight-950 shadow-[0_12px_32px_rgba(246,196,109,0.3)]"
                  >
                    <BookImage className="h-4 w-4" />
                    {climax.openAlbumCta}
                  </motion.button>
                )}

                <div className="flex items-center justify-center gap-3">
                  <motion.button
                    type="button"
                    onClick={() => {
                      sfx.playSparkle();
                      sfx.vibrate(15);
                      fireClimaxConfetti();
                    }}
                    whileTap={{ scale: 0.94 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-warm-gold/40 bg-warm-gold/15 px-4 py-2.5 text-xs font-semibold text-warm-gold hover:bg-warm-gold/25 transition-colors"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {climax.replayConfettiLabel}
                  </motion.button>

                  <motion.button
                    type="button"
                    onClick={scrollToTop}
                    whileTap={{ scale: 0.94 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                    {climax.backToTopLabel}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

