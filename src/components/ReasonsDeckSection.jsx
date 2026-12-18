import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Heart,
  RotateCcw,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import { CONTENT } from '../data/content';

const ICON_MAP = {
  Sun,
  Sparkles,
  Flame,
  Heart,
  Star,
  Compass,
};

const cardVariants = {
  exit: (direction) => ({
    x: direction === 'left' ? -320 : 320,
    rotate: direction === 'left' ? -18 : 18,
    opacity: 0,
    transition: { duration: 0.32, ease: [0.32, 0.72, 0, 1] },
  }),
};

function PolaroidCard({ card, stackIndex, onSwipe }) {
  const isTop = stackIndex === 0;
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-180, 0, 180], [-14, 0, 14]);
  const rightBadgeOpacity = useTransform(x, [24, 95], [0, 1]);
  const leftBadgeOpacity = useTransform(x, [-95, -24], [1, 0]);

  const Icon = ICON_MAP[card.icon] || Sparkles;

  const handleDragEnd = (_, info) => {
    const swipedRight = info.offset.x > 85 || info.velocity.x > 460;
    const swipedLeft = info.offset.x < -85 || info.velocity.x < -460;

    if (swipedRight) {
      onSwipe('right');
    } else if (swipedLeft) {
      onSwipe('left');
    }
  };

  // Profundidad sutil para las tarjetas de atrás (solo transform y opacity)
  const baseScale = 1 - stackIndex * 0.05;
  const baseY = stackIndex * 14;
  const baseRotate = stackIndex === 0 ? 0 : stackIndex % 2 === 1 ? -2.4 : 2.2;
  const baseOpacity = Math.max(0.35, 1 - stackIndex * 0.22);

  return (
    <motion.div
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : baseRotate,
        zIndex: 30 - stackIndex,
        backgroundColor: card.paperTint,
      }}
      variants={cardVariants}
      initial={{ scale: 0.9, opacity: 0, y: 24 }}
      animate={{
        scale: baseScale,
        opacity: baseOpacity,
        y: baseY,
      }}
      exit="exit"
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      onDragEnd={isTop ? handleDragEnd : undefined}
      whileDrag={{ cursor: 'grabbing', scale: 1.02 }}
      className={`absolute inset-x-0 top-0 mx-auto w-full max-w-[320px] select-none rounded-[1.75rem] p-3.5 pb-6 shadow-[0_24px_55px_rgba(0,0,0,0.42)] ring-1 ring-black/5 will-change-transform ${
        isTop ? 'cursor-grab touch-pan-y' : 'pointer-events-none'
      }`}
    >
      {/* Área superior estilo Polaroid (gráfica tipográfica + icono, sin fotos) */}
      <div
        className={`relative flex h-[225px] flex-col justify-between overflow-hidden rounded-[1.2rem] bg-gradient-to-br ${card.gradient} p-5`}
      >
        {/* Anillos geométricos decorativos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 -bottom-10 h-32 w-32 rounded-full bg-white/15"
        />

        <div className="relative z-10 flex items-center justify-between">
          <span
            style={{ color: card.accentText }}
            className="rounded-full bg-black/15 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.18em] uppercase backdrop-blur-sm"
          >
            {card.tag}
          </span>
          <span
            style={{ color: card.accentText }}
            className="font-mono text-xs font-medium opacity-80"
          >
            #{card.number}
          </span>
        </div>

        {/* Icono protagonista */}
        <div className="relative z-10 flex flex-1 items-center justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 shadow-inner backdrop-blur-md">
            <Icon
              className="h-10 w-10"
              style={{ color: card.accentText }}
              strokeWidth={1.75}
            />
          </div>
        </div>

        {/* Sellos reactivos al arrastrar */}
        {isTop && (
          <>
            <motion.span
              style={{ opacity: rightBadgeOpacity }}
              className="pointer-events-none absolute top-4 left-4 rounded-xl border-2 border-white bg-black/25 px-2.5 py-1 font-mono text-xs font-semibold text-white backdrop-blur-sm"
            >
              ♥ Siguiente
            </motion.span>
            <motion.span
              style={{ opacity: leftBadgeOpacity }}
              className="pointer-events-none absolute top-4 right-4 rounded-xl border-2 border-white bg-black/25 px-2.5 py-1 font-mono text-xs font-semibold text-white backdrop-blur-sm"
            >
              ✦ Otra más
            </motion.span>
          </>
        )}
      </div>

      {/* Pie de foto tipográfico de la Polaroid */}
      <div className="mt-4 px-2 text-left">
        <p className="font-serif text-[1.08rem] leading-snug text-slate-800">
          {card.phrase}
        </p>
      </div>
    </motion.div>
  );
}

export function ReasonsDeckSection({ sfx }) {
  const { deck } = CONTENT;
  const [cards, setCards] = useState(deck.cards);
  const [exitDirection, setExitDirection] = useState('right');

  const swipeTopCard = (direction = 'right') => {
    if (cards.length === 0) return;
    sfx.playSoftPop(direction === 'right' ? 1.12 : 0.96);
    sfx.vibrate(12);

    setExitDirection(direction);
    setCards((prev) => prev.slice(1));
  };

  const resetDeck = () => {
    sfx.playSparkle();
    sfx.vibrate(16);
    setExitDirection('right');
    setCards(deck.cards);
  };

  const viewedCount = deck.cards.length - cards.length;

  return (
    <section id="razones" className="relative px-5 py-24 overflow-hidden">
      <div className="mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="font-mono text-[10px] tracking-[0.22em] text-warm-gold uppercase">
            {deck.eyebrow}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-light text-white sm:text-4xl">
            {deck.title}
          </h2>
          <p className="mt-2.5 text-sm text-slate-300/80">{deck.subtitle}</p>
        </motion.div>

        {/* Indicador de progreso del mazo */}
        <div className="mt-6 flex items-center justify-center gap-1.5">
          {deck.cards.map((item, idx) => (
            <span
              key={item.id}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                idx < viewedCount
                  ? 'w-2 bg-warm-gold/45'
                  : idx === viewedCount
                    ? 'w-6 bg-warm-gold'
                    : 'w-2 bg-white/20'
              }`}
            />
          ))}
        </div>

        {/* Contenedor del mazo de cartas */}
        <div className="relative mt-7 h-[378px] w-full">
          <AnimatePresence custom={exitDirection} mode="popLayout">
            {cards.length > 0 ? (
              cards.slice(0, 3).map((card, stackIndex) => (
                <PolaroidCard
                  key={card.id}
                  card={card}
                  stackIndex={stackIndex}
                  onSwipe={swipeTopCard}
                />
              ))
            ) : (
              <motion.div
                key="deck-complete"
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 240, damping: 22 }}
                className="mx-auto flex h-[340px] w-full max-w-[320px] flex-col items-center justify-center rounded-[1.75rem] border border-warm-gold/30 bg-midnight-900/75 px-6 text-center shadow-2xl backdrop-blur-md"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-warm-gold/15 text-warm-gold">
                  <Sparkles className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-normal text-warm-cream">
                  {deck.finishedTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300/85">
                  {deck.finishedSubtitle}
                </p>
                <motion.button
                  type="button"
                  onClick={resetDeck}
                  whileTap={{ scale: 0.94 }}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-warm-gold/40 bg-warm-gold/15 px-5 py-2.5 text-xs font-semibold text-warm-gold transition-colors hover:bg-warm-gold/25"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {deck.resetButton}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Controles táctiles alternativos debajo del mazo */}
        {cards.length > 0 && (
          <div className="mt-2 flex items-center justify-center gap-5">
            <motion.button
              type="button"
              onClick={() => swipeTopCard('left')}
              whileTap={{ scale: 0.9 }}
              aria-label="Deslizar carta a la izquierda"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-warm-peach/45 hover:text-warm-peach transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </motion.button>

            <span className="font-mono text-[11px] tracking-wider text-slate-400">
              {deck.dragHint}
            </span>

            <motion.button
              type="button"
              onClick={() => swipeTopCard('right')}
              whileTap={{ scale: 0.9 }}
              aria-label="Deslizar carta a la derecha"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-warm-gold/45 hover:text-warm-gold transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}

