import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Flower2,
  Moon,
  Music,
  Pause,
  Play,
  RotateCw,
  Sparkles,
  X,
} from 'lucide-react';
import { CONTENT } from '../data/content';
import { useStoryMusic } from '../hooks/useStoryMusic';

const WHEEL_ICONS = {
  'beast-rose': Crown,
  eclipse: Moon,
  crystal: Compass,
  rose: Flower2,
};

/**
 * Emblema geométrico ligero (transform + opacity) para cada cuento.
 */
function StoryEmblem({ type }) {
  if (type === 'beast-rose') {
    return (
      <div className="relative flex h-24 w-full items-center justify-center">
        <div className="relative flex h-22 w-18 flex-col items-center justify-end rounded-t-full border border-slate-200/35 bg-gradient-to-b from-slate-100/12 via-slate-300/6 to-transparent pb-2.5 shadow-[0_0_24px_rgba(244,114,154,0.2)]" style={{ height: 86, width: 72 }}>
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="h-6 w-6 rounded-full bg-gradient-to-tr from-[#9B1C31] via-[#E5536A] to-[#F6C46D] shadow-[0_0_20px_rgba(244,114,154,0.75)]"
          />
          <div className="h-5 w-[2px] rounded-full bg-gradient-to-b from-warm-gold/80 to-emerald-400/50" />
          <div className="h-1.5 w-12 rounded-full bg-gradient-to-r from-slate-600 via-warm-gold/70 to-slate-600" />
          <motion.span
            animate={{ y: [0, 7, 0], x: [0, 3, 0], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-3.5 top-7 h-1.5 w-1.5 rounded-full bg-warm-rose/85"
          />
        </div>
      </div>
    );
  }

  if (type === 'eclipse') {
    return (
      <div className="relative flex h-24 w-full items-center justify-center">
        <motion.div
          animate={{ x: [-4, 0, -4] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-14 w-14 rounded-full border border-slate-200/50 bg-gradient-to-br from-slate-100 via-slate-300 to-slate-500 shadow-[0_0_24px_rgba(226,232,240,0.3)]"
        />
        <motion.div
          animate={{ x: [4, 0, 4], scale: [1, 1.06, 1] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="-ml-4 h-11 w-11 rounded-full border border-warm-gold/70 bg-gradient-to-br from-[#F6C46D] via-[#D9825B] to-[#9E4F3E] shadow-[0_0_26px_rgba(246,196,109,0.5)]"
        />
      </div>
    );
  }

  if (type === 'crystal') {
    return (
      <div className="relative flex h-24 w-full items-center justify-center gap-4">
        <div className="w-4 rounded-full border border-slate-200/40 bg-gradient-to-b from-slate-100/90 via-slate-300/70 to-slate-600/60" style={{ height: 64 }} />
        <motion.span
          animate={{ scale: [0.9, 1.25, 0.9], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-warm-gold shadow-[0_0_14px_rgba(246,196,109,0.9)]"
        />
        <motion.div
          animate={{ rotate: [45, 52, 45] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-11 w-11 rotate-45 rounded-xl border border-warm-gold/60 bg-gradient-to-br from-[#F6C46D] via-[#C97653] to-[#8C463B] shadow-[0_0_24px_rgba(255,173,133,0.45)]"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-24 w-full items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="absolute rounded-full border border-dashed border-slate-300/35"
        style={{ width: 78, height: 78 }}
      />
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-200/30 bg-slate-200/10 backdrop-blur-sm">
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#9E4A47] via-[#E87A64] to-[#F6C46D] shadow-[0_0_22px_rgba(244,114,154,0.55)]"
        />
      </div>
    </div>
  );
}

export function StoriesSection({ sfx, bgm }) {
  const { stories } = CONTENT;
  const count = stories.items.length; // 4 cuentos (90° cada uno)
  const stepAngle = 360 / count;

  const [activeIndex, setActiveIndex] = useState(0);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [readingStory, setReadingStory] = useState(null);

  const storyMusic = useStoryMusic(sfx.isMuted);
  const current = stories.items[activeIndex];

  // Bloquea el scroll del fondo mientras el lector completo está abierto
  useEffect(() => {
    if (!readingStory) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [readingStory]);

  const rotateToIndex = (targetIdx, extraSpins = 0) => {
    const normalizedCurrent = ((activeIndex % count) + count) % count;
    let delta = targetIdx - normalizedCurrent;
    if (extraSpins > 0) {
      if (delta <= 0) delta += count;
      delta += extraSpins * count;
    } else {
      // Camino más corto cuando el usuario elige directamente
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
    }

    setActiveIndex(((targetIdx % count) + count) % count);
    // Rotamos el disco en sentido inverso al índice para traer esa estación arriba (12 en punto)
    setWheelRotation((prev) => prev - delta * stepAngle);
  };

  const handleDirectSelect = (idx) => {
    if (isSpinning || idx === activeIndex) return;
    sfx.playSoftPop(1 + idx * 0.08);
    sfx.vibrate(10);
    rotateToIndex(idx, 0);
  };

  const handleStep = (dir) => {
    if (isSpinning) return;
    const nextIdx = (activeIndex + dir + count) % count;
    sfx.playSoftPop(dir > 0 ? 1.1 : 0.94);
    sfx.vibrate(10);
    rotateToIndex(nextIdx, 0);
  };

  const handleSpinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    sfx.playSoftPop(1.02);
    sfx.vibrate(15);

    // Elige un cuento distinto al actual para que siempre sorprenda
    const candidates = stories.items
      .map((_, i) => i)
      .filter((i) => i !== activeIndex);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];

    rotateToIndex(chosen, 2);

    // Pequeños clics suaves durante el giro
    setTimeout(() => sfx.playSoftPop(1.08), 180);
    setTimeout(() => sfx.playSoftPop(1.16), 420);
    setTimeout(() => sfx.playSoftPop(1.24), 700);
    setTimeout(() => {
      sfx.playSparkle();
      sfx.vibrate([12, 24, 14]);
      setIsSpinning(false);
    }, 1050);
  };

  const handleOpenReader = (story) => {
    sfx.playSoftPop(1.12);
    sfx.vibrate(14);
    bgm?.suspend('story');
    setReadingStory(story);
    storyMusic.playStoryTheme(story.id);
  };

  const handleCloseReader = () => {
    sfx.playSoftPop(0.9);
    storyMusic.stopStoryTheme(false);
    setReadingStory(null);
    bgm?.resume('story');
  };

  const resumeBgm = bgm?.resume;
  useEffect(() => {
    return () => {
      resumeBgm?.('story');
    };
  }, [resumeBgm]);

  return (
    <section id="cuentos" className="relative px-5 py-24">
      <div className="mx-auto max-w-md">
        {/* Encabezado */}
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

        {/* =================================================================
            RULETA CIRCULAR ANIMADA DE CUENTOS
            ================================================================= */}
        <div className="relative mt-9 flex flex-col items-center">
          {/* Puntero dorado superior (12 en punto) */}
          <div className="relative z-30 -mb-2.5 flex flex-col items-center">
            <span
              className="h-4 w-4 bg-gradient-to-b from-warm-gold to-warm-coral shadow-[0_0_14px_rgba(246,196,109,0.85)]"
              style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }}
            />
          </div>

          <div className="relative flex items-center justify-center">
            {/* Flecha izquierda */}
            <motion.button
              type="button"
              onClick={() => handleStep(-1)}
              whileTap={{ scale: 0.9 }}
              aria-label="Cuento anterior"
              className="mr-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-midnight-950/75 text-slate-200 backdrop-blur-md hover:border-warm-gold/50 hover:text-warm-gold"
            >
              <ChevronLeft className="h-4 w-4" />
            </motion.button>

            {/* Disco giratorio */}
            <div className="relative flex h-[252px] w-[252px] items-center justify-center">
              {/* Anillo exterior brillante */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border border-warm-gold/30 bg-gradient-to-b from-midnight-900/90 via-[#1C1628]/90 to-[#291822]/90 shadow-[0_20px_60px_rgba(0,0,0,0.55)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-full border border-dashed border-white/12"
              />

              {/* Rueda rotatoria */}
              <motion.div
                animate={{ rotate: wheelRotation }}
                transition={{
                  duration: isSpinning ? 1.05 : 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative h-full w-full will-change-transform"
              >
                {/* Líneas divisorias de los 4 cuadrantes */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 flex items-center justify-center"
                >
                  <span className="h-full w-[1px] rotate-45 bg-gradient-to-b from-transparent via-white/12 to-transparent" />
                  <span className="absolute h-full w-[1px] -rotate-45 bg-gradient-to-b from-transparent via-white/12 to-transparent" />
                </div>

                {/* Las 4 estaciones alrededor del círculo */}
                {stories.items.map((item, idx) => {
                  const angleDeg = idx * stepAngle;
                  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
                  const radius = 84;
                  const cx = 126 + Math.cos(angleRad) * radius;
                  const cy = 126 + Math.sin(angleRad) * radius;
                  const Icon = WHEEL_ICONS[item.emblem] || Sparkles;
                  const isSelected = idx === activeIndex;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleDirectSelect(idx)}
                      style={{
                        left: cx,
                        top: cy,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className="absolute z-10 focus:outline-none"
                    >
                      {/* Contra-rotación para que cada icono y etiqueta queden derechos */}
                      <motion.div
                        animate={{ rotate: -wheelRotation }}
                        transition={{
                          duration: isSpinning ? 1.05 : 0.65,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`flex h-16 w-16 flex-col items-center justify-center rounded-full border px-1 text-center transition-colors will-change-transform ${
                          isSelected
                            ? 'border-warm-gold bg-gradient-to-br from-warm-gold/30 via-warm-coral/30 to-midnight-950/90 text-warm-cream shadow-[0_0_24px_rgba(246,196,109,0.45)]'
                            : 'border-white/15 bg-midnight-950/80 text-slate-300 hover:border-warm-peach/45'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 ${
                            isSelected ? 'text-warm-gold' : 'text-slate-400'
                          }`}
                        />
                        <span className="mt-1 text-[9px] font-semibold leading-tight tracking-tight">
                          {item.wheelShort}
                        </span>
                      </motion.div>
                    </button>
                  );
                })}
              </motion.div>

              {/* Botón central "Girar" */}
              <motion.button
                type="button"
                onClick={handleSpinWheel}
                disabled={isSpinning}
                whileTap={{ scale: 0.9 }}
                className="absolute z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-warm-cream/40 bg-gradient-to-br from-warm-gold via-warm-peach to-warm-coral text-midnight-950 shadow-[0_0_32px_rgba(255,145,115,0.48)] will-change-transform focus:outline-none"
              >
                <RotateCw
                  className={`h-4 w-4 ${isSpinning ? 'animate-spin' : ''}`}
                />
                <span className="mt-1 font-mono text-[9px] font-bold uppercase tracking-wider">
                  {isSpinning ? 'Girando' : 'Girar'}
                </span>
              </motion.button>
            </div>

            {/* Flecha derecha */}
            <motion.button
              type="button"
              onClick={() => handleStep(1)}
              whileTap={{ scale: 0.9 }}
              aria-label="Cuento siguiente"
              className="ml-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-midnight-950/75 text-slate-200 backdrop-blur-md hover:border-warm-gold/50 hover:text-warm-gold"
            >
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>

        {/* =================================================================
            TARJETA PREVIA DEL CUENTO SELECCIONADO + BOTÓN LEER COMPLETO
            ================================================================= */}
        <div className="mt-7">
          <AnimatePresence mode="wait">
            <motion.article
              key={current.id}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-b from-[#11182A]/92 via-[#1C1829]/92 to-[#2B1A23]/92 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.18em] text-warm-gold/90 uppercase">
                  {current.origin}
                </span>
                <span className="font-mono text-[10px] text-slate-400">
                  0{activeIndex + 1} / 0{count}
                </span>
              </div>

              <div className="my-3.5 rounded-2xl border border-white/8 bg-midnight-950/50 py-1">
                <StoryEmblem type={current.emblem} />
              </div>

              <h3 className="font-serif text-[1.65rem] leading-tight font-normal text-warm-cream">
                {current.title}
              </h3>

              <blockquote className="mt-2.5 border-l-2 border-warm-gold/55 pl-3.5 font-serif text-sm italic leading-relaxed text-warm-peach/95">
                {current.quote}
              </blockquote>

              <p className="mt-3.5 text-sm leading-relaxed text-slate-300/90">
                {current.summary}
              </p>

              {/* Botón principal: Leer cuento completo con melodía suave */}
              <motion.button
                type="button"
                onClick={() => handleOpenReader(current)}
                whileTap={{ scale: 0.96 }}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-warm-gold via-warm-peach to-warm-coral px-5 py-3.5 text-xs font-semibold text-midnight-950 shadow-[0_12px_30px_rgba(255,145,115,0.35)]"
              >
                <BookOpen className="h-4 w-4" />
                {stories.readFullButton}
              </motion.button>

              <p className="mt-2.5 flex items-center justify-center gap-1.5 font-mono text-[10px] text-warm-gold/80">
                <Music className="h-3 w-3" />
                {current.musicTitle}
              </p>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      {/* ===================================================================
          LECTOR INMERSIVO DE CUENTO COMPLETO + MELODÍA SUAVE DE FONDO
          =================================================================== */}
      <AnimatePresence>
        {readingStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#0A0B14]/96 backdrop-blur-xl"
          >
            {/* Barra superior del lector con controles de música suave */}
            <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0F1220]/90 px-4 py-3.5">
              <button
                type="button"
                onClick={storyMusic.toggleStoryMusic}
                className="flex min-w-0 items-center gap-2 rounded-full border border-warm-gold/35 bg-warm-gold/10 px-3 py-1.5 text-[11px] font-medium text-warm-gold"
              >
                {storyMusic.isPlaying ? (
                  <Pause className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <Play className="h-3.5 w-3.5 shrink-0" />
                )}
                <span className="truncate">
                  {sfx.isMuted
                    ? 'Audio silenciado'
                    : storyMusic.currentTrackLabel || readingStory.musicTitle}
                </span>
                {storyMusic.isPlaying && !sfx.isMuted && (
                  <span className="flex h-2.5 items-end gap-[2px] ml-0.5">
                    {[0, 1, 2].map((b) => (
                      <motion.span
                        key={b}
                        className="h-full w-[2px] origin-bottom rounded-full bg-warm-gold"
                        animate={{ scaleY: [0.3, 1, 0.4] }}
                        transition={{
                          duration: 0.95 + b * 0.18,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={handleCloseReader}
                aria-label="Cerrar cuento"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-warm-peach/50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Cuerpo scrollable del libro de cuentos */}
            <div className="flex-1 overflow-y-auto px-5 py-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-md pb-12"
              >
                <div className="text-center">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-warm-gold uppercase">
                    {readingStory.origin}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl font-normal text-warm-cream">
                    {readingStory.title}
                  </h3>
                </div>

                <div className="my-5 rounded-2xl border border-white/10 bg-white/[0.03] py-2">
                  <StoryEmblem type={readingStory.emblem} />
                </div>

                <blockquote className="mb-6 rounded-2xl border border-warm-gold/20 bg-warm-gold/[0.06] px-4 py-3.5 text-center font-serif text-sm italic leading-relaxed text-warm-peach">
                  {readingStory.quote}
                </blockquote>

                {/* Párrafos completos del cuento */}
                <div className="space-y-4 font-serif text-[1.06rem] leading-[1.82] text-slate-200/95">
                  {readingStory.fullStory.map((p, i) => (
                    <p
                      key={i}
                      className={
                        i === 0
                          ? 'first-letter:float-left first-letter:mr-2.5 first-letter:font-serif first-letter:text-4xl first-letter:leading-none first-letter:text-warm-gold'
                          : ''
                      }
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {/* Bloque "En nuestra versión" */}
                <div className="mt-7 rounded-2xl border border-white/10 bg-midnight-950/70 p-4">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-warm-gold uppercase">
                    {stories.versionLabel}
                  </span>
                  <div className="mt-3 flex flex-col gap-2.5">
                    <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200">
                      <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-slate-100 to-slate-400" />
                      <span>{readingStory.himTrait}</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs leading-relaxed text-warm-cream">
                      <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-[#F6C46D] via-[#C97653] to-[#8C463B]" />
                      <span>{readingStory.herTrait}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col items-center text-center">
                  <Sparkles className="h-4 w-4 text-warm-gold" />
                  <p className="mt-2 font-serif text-base italic text-warm-peach">
                    {readingStory.footerLine}
                  </p>
                  <span className="mt-3 font-serif text-xs italic tracking-[0.18em] text-[#93C5FD]/75">
                    — {CONTENT.meta.signatureWord} —
                  </span>
                  <motion.button
                    type="button"
                    onClick={handleCloseReader}
                    whileTap={{ scale: 0.95 }}
                    className="mt-7 rounded-full border border-white/20 bg-white/8 px-6 py-2.5 text-xs font-medium text-warm-cream hover:border-warm-gold/50"
                  >
                    Cerrar cuento y volver
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
