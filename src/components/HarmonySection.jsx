import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { CONTENT } from '../data/content';

function StickyHarmonyCard({ pair, index, total }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  // Escala y opacidad suaves controladas por el scroll (100% GPU-composited)
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.55, 1, 1]);

  // Offset escalonado para que se apilen visualmente al bajar
  const stickyTop = 88 + index * 14;
  const isFinal = index === total - 1;

  return (
    <div
      ref={cardRef}
      className="sticky mb-7 last:mb-0"
      style={{ top: `${stickyTop}px`, zIndex: index + 1 }}
    >
      <motion.article
        style={{ scale, opacity }}
        className={`relative overflow-hidden rounded-[1.85rem] border shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl will-change-transform ${
          isFinal
            ? 'border-warm-gold/40 bg-gradient-to-b from-[#131C31]/95 via-[#241B2D]/95 to-[#331E26]/95'
            : 'border-white/12 bg-gradient-to-b from-[#101728]/95 via-[#181829]/95 to-[#281924]/95'
        }`}
      >
        {/* Mitad superior: La Calma (Él) */}
        <div className="px-6 pt-6 pb-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.22em] text-slate-400">
              {pair.index} / 0{total}
            </span>
            <span className="h-1.5 w-8 rounded-full bg-slate-600/60" />
          </div>

          <p className="mt-4 text-base font-medium leading-snug text-slate-300">
            {pair.calmText}
          </p>
        </div>

        {/* Puente luminoso entre ambos mundos */}
        <div className="relative flex items-center px-6">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-slate-600/50 via-warm-peach/60 to-transparent" />
          <span className="mx-3 flex h-6 w-6 items-center justify-center rounded-full border border-warm-gold/40 bg-warm-gold/10 text-warm-gold">
            <Sparkles className="h-3 w-3" />
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-warm-gold/50 via-warm-peach/60 to-transparent" />
        </div>

        {/* Mitad inferior: La Chispa (Ella) */}
        <div className="px-6 pt-5 pb-6">
          <p className="font-serif text-[1.45rem] italic leading-snug text-warm-cream">
            {pair.sparkText}
          </p>
          <p className="mt-3 font-mono text-[11px] tracking-wide text-warm-peach/85">
            {pair.note}
          </p>
        </div>
      </motion.article>
    </div>
  );
}

export function HarmonySection() {
  const { harmony } = CONTENT;

  return (
    <section id="armonia" className="relative px-5 py-24">
      <div className="mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <span className="font-mono text-[10px] tracking-[0.22em] text-warm-peach uppercase">
            {harmony.eyebrow}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-light text-white sm:text-4xl">
            {harmony.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300/80">
            {harmony.subtitle}
          </p>
        </motion.div>

        {/* Pila de tarjetas sticky vinculadas al scroll */}
        <div className="relative pb-6">
          {harmony.pairs.map((pair, index) => (
            <StickyHarmonyCard
              key={pair.id}
              pair={pair}
              index={index}
              total={harmony.pairs.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

