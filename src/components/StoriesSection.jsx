import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Sparkles } from 'lucide-react';
import { CONTENT } from '../data/content';

/**
 * Emblemas geométricos ligeros (SVG + transform/opacity) que representan
 * el contraste visual de cada cuento:
 *  - Él: alto, piel clara / plata lunar / azul nocturno
 *  - Ella: bajita, piel morenita / canela cálida / oro solar
 */
function StoryEmblem({ type }) {
  if (type === 'eclipse') {
    return (
      <div className="relative flex h-24 w-full items-center justify-center">
        {/* Luna clara (él) */}
        <motion.div
          animate={{ x: [-4, 0, -4] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-14 w-14 rounded-full border border-slate-200/50 bg-gradient-to-br from-slate-100 via-slate-300 to-slate-500 shadow-[0_0_24px_rgba(226,232,240,0.3)]"
        />
        {/* Sol cálido canela-dorado (ella) */}
        <motion.div
          animate={{ x: [4, 0, 4], scale: [1, 1.05, 1] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="-ml-5 h-11 w-11 rounded-full border border-warm-gold/70 bg-gradient-to-br from-[#F6C46D] via-[#D9825B] to-[#9E4F3E] shadow-[0_0_28px_rgba(246,196,109,0.5)]"
        />
      </div>
    );
  }

  if (type === 'crystal') {
    return (
      <div className="relative flex h-24 w-full items-center justify-center gap-4">
        {/* Monolito alto y claro (Milo / 1.87m) */}
        <div className="h-16 w-4 rounded-full border border-slate-200/40 bg-gradient-to-b from-slate-100/90 via-slate-300/70 to-slate-600/60 shadow-[0_0_18px_rgba(226,232,240,0.22)]" />
        {/* Destello de enlace */}
        <motion.span
          animate={{ scale: [0.9, 1.25, 0.9], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-warm-gold shadow-[0_0_14px_rgba(246,196,109,0.9)]"
        />
        {/* Diamante luminoso cálido (Kida / 1.56m) */}
        <motion.div
          animate={{ rotate: [45, 50, 45] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-11 w-11 rotate-45 rounded-xl border border-warm-gold/60 bg-gradient-to-br from-[#F6C46D] via-[#C97653] to-[#8C463B] shadow-[0_0_26px_rgba(255,173,133,0.45)]"
        />
      </div>
    );
  }

  // rose (El Principito y su Rosa)
  return (
    <div className="relative flex h-24 w-full items-center justify-center">
      {/* Órbita tranquila (él) */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="absolute h-20 w-20 rounded-full border border-dashed border-slate-300/35"
      />
      {/* Escudo suave de cristal */}
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-200/30 bg-slate-200/10 backdrop-blur-sm">
        {/* Rosa cálida y chispeante */}
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#9E4A47] via-[#E87A64] to-[#F6C46D] shadow-[0_0_22px_rgba(244,114,154,0.55)]"
        />
      </div>
    </div>
  );
}

export function StoriesSection({ sfx }) {
  const { stories } = CONTENT;
  const [activeIndex, setActiveIndex] = useState(0);
  const current = stories.items[activeIndex];

  const handleSelect = (idx) => {
    if (idx === activeIndex) return;
    setActiveIndex(idx);
    sfx.playSoftPop(1 + idx * 0.09);
    sfx.vibrate(10);
  };

  return (
    <section id="cuentos" className="relative px-5 py-24">
      <div className="mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-warm-peach uppercase">
            <BookOpen className="h-3 w-3" />
            {stories.eyebrow}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-light text-white sm:text-4xl">
            {stories.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300/80">
            {stories.subtitle}
          </p>
        </motion.div>

        {/* Selector de cuentos estilo capítulos */}
        <div className="mt-8 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-midnight-950/65 p-1.5 backdrop-blur-md">
          {stories.items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`relative rounded-xl px-2 py-2.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-midnight-950 font-semibold'
                    : 'text-slate-300/80 hover:text-warm-cream'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeStoryPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-warm-gold via-warm-peach to-warm-coral"
                  />
                )}
                <span className="relative z-10">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Tarjeta del cuento activo */}
        <div className="mt-5">
          <AnimatePresence mode="wait">
            <motion.article
              key={current.id}
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-b from-[#11182A]/90 via-[#1C1829]/90 to-[#291A22]/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-warm-gold/90 uppercase">
                  {current.origin}
                </span>
                <span className="font-mono text-[10px] text-slate-400">
                  0{activeIndex + 1} / 0{stories.items.length}
                </span>
              </div>

              {/* Ilustración geométrica del dúo */}
              <div className="my-4 rounded-2xl border border-white/8 bg-midnight-950/50 py-2">
                <StoryEmblem type={current.emblem} />
              </div>

              <h3 className="font-serif text-2xl font-normal text-warm-cream">
                {current.title}
              </h3>

              {/* Chips de contraste visual (él claro/alto vs ella morenita/bajita) */}
              <div className="mt-3.5 flex flex-col gap-2">
                <div className="flex items-center gap-2 rounded-xl border border-slate-400/20 bg-slate-200/8 px-3 py-2 text-xs text-slate-200">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-slate-100 to-slate-400" />
                  <span>{current.himTrait}</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-warm-gold/25 bg-warm-gold/10 px-3 py-2 text-xs text-warm-cream">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-[#F6C46D] via-[#C97653] to-[#8C463B]" />
                  <span>{current.herTrait}</span>
                </div>
              </div>

              {/* Relato */}
              <p className="mt-4 text-sm leading-relaxed text-slate-200/90">
                {current.excerpt}
              </p>

              <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-warm-gold" />
                <p className="font-serif text-sm italic text-warm-peach">
                  {current.footerLine}
                </p>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <p className="mt-3 text-center font-mono text-[10px] tracking-wider text-slate-400">
          {stories.tapHint}
        </p>
      </div>
    </section>
  );
}

