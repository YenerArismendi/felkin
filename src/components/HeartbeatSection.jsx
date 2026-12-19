import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Heart, Sparkles } from 'lucide-react';
import { CONTENT } from '../data/content';

export function HeartbeatSection({ sfx }) {
  const { heartbeat } = CONTENT;
  const [activated, setActivated] = useState(false);
  const [bpm, setBpm] = useState(heartbeat.calmBpm);
  const [beatWave, setBeatWave] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const animateBpmToPeak = () => {
    const startVal = bpm;
    const targetVal = heartbeat.peakBpm;
    const duration = 720;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setBpm(Math.round(startVal + (targetVal - startVal) * eased));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(step);
  };

  const handlePulse = () => {
    sfx.playHeartbeat();
    sfx.vibrate([32, 95, 24]);
    setBeatWave((w) => w + 1);

    if (!activated) {
      setActivated(true);
      animateBpmToPeak();
    }
  };

  return (
    <section id="latido" className="relative px-5 py-24">
      <div className="mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-warm-rose uppercase">
            <Activity className="h-3.5 w-3.5" />
            {heartbeat.eyebrow}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-light text-white sm:text-4xl">
            {heartbeat.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300/80">
            {heartbeat.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={`relative mt-9 overflow-hidden rounded-[2.1rem] border p-6 text-center shadow-[0_24px_65px_rgba(0,0,0,0.48)] backdrop-blur-xl transition-colors duration-500 ${
            activated
              ? 'border-warm-rose/45 bg-gradient-to-b from-[#23121E]/90 via-[#2B1622]/90 to-[#18101C]/92'
              : 'border-white/12 bg-midnight-950/70'
          }`}
        >
          {/* Estado superior */}
          <span
            className={`inline-block font-mono text-[10px] tracking-[0.22em] uppercase ${
              activated ? 'text-warm-gold' : 'text-slate-400'
            }`}
          >
            {activated ? heartbeat.excitedStatus : heartbeat.calmStatus}
          </span>

          {/* Botón de corazón pulsante */}
          <div className="relative my-6 flex flex-col items-center justify-center">
            <AnimatePresence>
              {beatWave > 0 && (
                <motion.span
                  key={beatWave}
                  aria-hidden="true"
                  initial={{ scale: 0.75, opacity: 0.75 }}
                  animate={{ scale: 2.15, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute h-28 w-28 rounded-full border-2 border-warm-rose/65 will-change-[transform,opacity]"
                />
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={handlePulse}
              whileTap={{ scale: 0.9 }}
              animate={{
                scale: activated ? [1, 1.1, 0.98, 1.07, 1] : [1, 1.04, 1],
              }}
              transition={{
                duration: activated ? 0.85 : 1.7,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              aria-label={activated ? heartbeat.buttonPeak : heartbeat.buttonCalm}
              className={`relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 shadow-2xl will-change-transform focus:outline-none focus-visible:ring-4 focus-visible:ring-warm-rose/40 ${
                activated
                  ? 'border-warm-gold/70 bg-gradient-to-br from-warm-rose via-warm-coral to-warm-gold text-midnight-950 shadow-[0_0_45px_rgba(244,114,154,0.48)]'
                  : 'border-slate-500/50 bg-gradient-to-br from-midnight-800 to-midnight-950 text-slate-200'
              }`}
            >
              <Heart
                className={`h-8 w-8 ${
                  activated ? 'fill-midnight-950/90 text-midnight-950' : 'text-warm-rose/85'
                }`}
              />
              <span className="mt-1 font-mono text-lg font-bold leading-none">
                {bpm}
              </span>
              <span className="font-mono text-[9px] tracking-[0.16em] uppercase opacity-80">
                BPM
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={handlePulse}
              whileTap={{ scale: 0.95 }}
              className={`mt-5 rounded-full border px-5 py-2 text-xs font-semibold transition-colors ${
                activated
                  ? 'border-warm-gold/45 bg-warm-gold/15 text-warm-gold'
                  : 'border-warm-rose/45 bg-warm-rose/15 text-warm-cream hover:bg-warm-rose/25'
              }`}
            >
              {activated ? heartbeat.buttonPeak : heartbeat.buttonCalm}
            </motion.button>
          </div>

          {/* Confesión honesta revelada al llegar a 100 BPM */}
          <AnimatePresence mode="wait">
            {activated ? (
              <motion.div
                key="confession-open"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2 rounded-2xl border border-warm-gold/25 bg-midnight-950/60 px-5 py-5 text-left"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-warm-gold uppercase">
                  <Sparkles className="h-3 w-3" />
                  {heartbeat.confessionLead}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-warm-cream/92">
                  {heartbeat.confessionBody}
                </p>
                <p className="mt-4 font-serif text-2xl italic text-warm-gold text-center">
                  “{heartbeat.confessionClosing}”
                </p>
                <div className="mt-3 flex items-center justify-center gap-1.5 opacity-90">
                  <span className="font-serif text-sm italic tracking-[0.12em] text-[#BFDBFE]">
                    {CONTENT.meta.signatureWord}
                  </span>
                  <Heart
                    aria-hidden="true"
                    className="h-3.5 w-3.5 fill-[#60A5FA] text-[#93C5FD]"
                  />
                </div>
              </motion.div>
            ) : (
              <motion.p
                key="confession-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs italic text-slate-400"
              >
                {heartbeat.resetHint}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

