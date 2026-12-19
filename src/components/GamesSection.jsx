import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Activity,
  Gamepad2,
  Gift,
  Heart,
  Moon,
  RotateCcw,
  Ruler,
  Sparkles,
  Sun,
  Trophy,
} from 'lucide-react';
import { CONTENT } from '../data/content';

const MEMORY_ICONS = {
  Ruler,
  Sparkles,
  Activity,
  Moon,
  Sun,
  Heart,
};

function createShuffledDeck(pairs) {
  const deck = pairs.flatMap((pair) => [
    { uid: `${pair.id}-a`, pairId: pair.id, label: pair.label, icon: pair.icon, message: pair.message },
    { uid: `${pair.id}-b`, pairId: pair.id, label: pair.label, icon: pair.icon, message: pair.message },
  ]);
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

/* =========================================================================
   JUEGO 1: ¿QUIÉN DE LOS DOS?
   ========================================================================= */
function WhoGame({ sfx }) {
  const { whoGame } = CONTENT.games;
  const [index, setIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [finished, setFinished] = useState(false);

  const current = whoGame.questions[index];

  const handleVote = (who) => {
    if (selectedChoice) return;
    setSelectedChoice(who);
    sfx.playSparkle();
    sfx.vibrate(14);
  };

  const handleNext = () => {
    sfx.playSoftPop(1.08);
    if (index + 1 >= whoGame.questions.length) {
      setFinished(true);
      sfx.playChime();
      confetti({
        particleCount: 38,
        spread: 70,
        origin: { y: 0.65 },
        colors: CONTENT.palette.confettiWarm,
        disableForReducedMotion: true,
      });
    } else {
      setIndex((i) => i + 1);
      setSelectedChoice(null);
    }
  };

  const handleRestart = () => {
    sfx.playSoftPop(0.95);
    setIndex(0);
    setSelectedChoice(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center py-6 text-center"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-warm-gold/20 text-warm-gold">
          <Trophy className="h-7 w-7" />
        </div>
        <h3 className="mt-4 font-serif text-2xl text-warm-cream">
          {whoGame.finishTitle}
        </h3>
        <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-slate-300">
          {whoGame.finishBody}
        </p>
        <motion.button
          type="button"
          onClick={handleRestart}
          whileTap={{ scale: 0.94 }}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-warm-gold/40 bg-warm-gold/15 px-5 py-2.5 text-xs font-semibold text-warm-gold"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {whoGame.restartLabel}
        </motion.button>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>{whoGame.intro}</span>
        <span className="text-warm-gold">
          {index + 1}/{whoGame.questions.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.25 }}
          className="mt-4"
        >
          <p className="min-h-[72px] font-serif text-xl leading-snug text-warm-cream">
            {current.prompt}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <motion.button
              type="button"
              onClick={() => handleVote('him')}
              whileTap={{ scale: 0.95 }}
              className={`rounded-2xl border px-3 py-3.5 text-xs font-semibold transition-colors ${
                selectedChoice === 'him'
                  ? 'border-slate-300 bg-slate-200 text-midnight-950'
                  : 'border-slate-500/40 bg-slate-800/70 text-slate-200 hover:border-slate-300/60'
              }`}
            >
              {whoGame.himButton}
            </motion.button>

            <motion.button
              type="button"
              onClick={() => handleVote('her')}
              whileTap={{ scale: 0.95 }}
              className={`rounded-2xl border px-3 py-3.5 text-xs font-semibold transition-colors ${
                selectedChoice === 'her'
                  ? 'border-warm-gold bg-gradient-to-r from-warm-gold to-warm-coral text-midnight-950'
                  : 'border-warm-gold/35 bg-warm-coral/15 text-warm-cream hover:border-warm-gold/70'
              }`}
            >
              {whoGame.herButton}
            </motion.button>
          </div>

          <AnimatePresence>
            {selectedChoice && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 rounded-2xl border border-warm-gold/25 bg-midnight-950/70 p-4 text-center"
              >
                <p className="text-sm leading-relaxed text-warm-cream">
                  {current.reactions[selectedChoice]}
                </p>
                <motion.button
                  type="button"
                  onClick={handleNext}
                  whileTap={{ scale: 0.95 }}
                  className="mt-3.5 rounded-full bg-warm-gold px-5 py-2 text-xs font-semibold text-midnight-950"
                >
                  {index + 1 >= whoGame.questions.length ? 'Ver resultado' : 'Siguiente pregunta →'}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* =========================================================================
   JUEGO 2: MEMORAMA DE NOSOTROS DOS (Personal y emotivo)
   ========================================================================= */
function MemoryCoupleGame({ sfx }) {
  const { memoryGame } = CONTENT.games;
  const [deck, setDeck] = useState(() => createShuffledDeck(memoryGame.pairs));
  const [flippedUids, setFlippedUids] = useState([]);
  const [matchedPairIds, setMatchedPairIds] = useState([]);
  const [moves, setMoves] = useState(0);
  const [unlockedPair, setUnlockedPair] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const totalPairs = memoryGame.pairs.length;
  const isComplete = matchedPairIds.length === totalPairs;

  const pairLookup = useMemo(() => {
    const map = {};
    memoryGame.pairs.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, [memoryGame.pairs]);

  const handleRestart = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    sfx.playSoftPop(0.95);
    setDeck(createShuffledDeck(memoryGame.pairs));
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMoves(0);
    setUnlockedPair(null);
    setIsLocked(false);
  };

  const handleFlip = (card) => {
    if (isLocked) return;
    if (flippedUids.includes(card.uid) || matchedPairIds.includes(card.pairId)) return;

    sfx.playSoftPop(1.06);
    sfx.vibrate(10);

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const firstCard = deck.find((c) => c.uid === nextFlipped[0]);

      if (firstCard && firstCard.pairId === card.pairId) {
        const nextMatched = [...matchedPairIds, card.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedUids([]);
        setUnlockedPair(pairLookup[card.pairId]);

        if (nextMatched.length === totalPairs) {
          sfx.playChime();
          sfx.vibrate([18, 35, 22]);
          confetti({
            particleCount: 50,
            spread: 80,
            origin: { y: 0.62 },
            colors: CONTENT.palette.confettiWarm,
            disableForReducedMotion: true,
          });
        } else {
          sfx.playSparkle();
          sfx.vibrate([12, 22, 12]);
          confetti({
            particleCount: 16,
            spread: 50,
            scalar: 0.75,
            origin: { y: 0.62 },
            colors: CONTENT.palette.confettiWarm,
            disableForReducedMotion: true,
          });
        }
      } else {
        setIsLocked(true);
        timeoutRef.current = setTimeout(() => {
          setFlippedUids([]);
          setIsLocked(false);
        }, 720);
      }
    }
  };

  return (
    <div>
      {/* Marcador limpio */}
      <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-midnight-950/65 px-4 py-2.5 font-mono text-[11px]">
        <span className="text-slate-300">
          {memoryGame.pairsLabel}:{' '}
          <strong className="text-warm-gold">
            {matchedPairIds.length}/{totalPairs}
          </strong>
        </span>
        <span className="text-slate-300">
          {memoryGame.movesLabel}:{' '}
          <strong className="text-warm-peach">{moves}</strong>
        </span>
      </div>

      {/* Mensaje bonito desbloqueado con cada pareja encontrada */}
      <div className="mt-3 min-h-[76px] rounded-2xl border border-warm-gold/20 bg-midnight-950/60 px-3.5 py-3 flex items-center justify-center text-center">
        <AnimatePresence mode="wait">
          {unlockedPair ? (
            <motion.div
              key={unlockedPair.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-warm-gold uppercase">
                ✦ {unlockedPair.label}
              </span>
              <p className="mt-1 text-xs leading-relaxed text-warm-cream/95">
                {unlockedPair.message}
              </p>
            </motion.div>
          ) : (
            <motion.p
              key="idle-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs leading-relaxed text-slate-300/80"
            >
              {memoryGame.idleHint}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Cuadrícula 3x4 táctil de cartas 3D */}
      <div className="mt-4 grid grid-cols-3 gap-2.5" style={{ perspective: 900 }}>
        {deck.map((card) => {
          const isMatched = matchedPairIds.includes(card.pairId);
          const isRevealed = isMatched || flippedUids.includes(card.uid);
          const Icon = MEMORY_ICONS[card.icon] || Sparkles;
          const isBlueHeart = card.pairId === 'aishiteru';

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              disabled={isMatched}
              aria-label={isRevealed ? card.label : 'Voltear carta'}
              className="relative h-[78px] w-full focus:outline-none"
            >
              <motion.div
                animate={{ rotateY: isRevealed ? 180 : 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative h-full w-full will-change-transform"
              >
                {/* Dorso cerrado */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0 flex items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-midnight-800 via-[#191E33] to-midnight-950 shadow-md"
                >
                  <span className="text-sm text-warm-gold/65">✦</span>
                </div>

                {/* Frente descubierto con dato nuestro */}
                <div
                  style={{
                    transform: 'rotateY(180deg)',
                    backfaceVisibility: 'hidden',
                  }}
                  className={`absolute inset-0 flex flex-col items-center justify-center rounded-2xl border px-1.5 text-center transition-colors ${
                    isMatched
                      ? 'border-warm-gold/70 bg-gradient-to-br from-warm-gold/25 via-warm-coral/20 to-[#2A1924] shadow-[0_0_18px_rgba(246,196,109,0.25)]'
                      : 'border-warm-peach/45 bg-gradient-to-br from-[#241B2D] to-[#1A1524]'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      isBlueHeart
                        ? 'fill-[#60A5FA] text-[#93C5FD]'
                        : isMatched
                          ? 'text-warm-gold'
                          : 'text-warm-peach'
                    }`}
                  />
                  <span className="mt-1 font-serif text-[11px] leading-tight text-warm-cream">
                    {card.label}
                  </span>
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>

      {/* Cierre feliz al completar todas las parejas */}
      <AnimatePresence>
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-2xl border border-warm-gold/35 bg-gradient-to-b from-warm-gold/12 to-midnight-950/75 p-4 text-center"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] text-warm-gold uppercase">
              {memoryGame.finishBadge} · {moves} intentos
            </span>
            <h4 className="mt-1 font-serif text-lg text-warm-cream">
              {memoryGame.finishTitle}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-200/90">
              {memoryGame.finishBody}
            </p>
            <motion.button
              type="button"
              onClick={handleRestart}
              whileTap={{ scale: 0.94 }}
              className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-warm-gold/45 bg-warm-gold/15 px-4 py-2 text-xs font-semibold text-warm-gold"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {memoryGame.restartLabel}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* =========================================================================
   JUEGO 3: RULETA DE VALES PARA LOS DOS
   ========================================================================= */
function VoucherWheelGame({ sfx }) {
  const { wheelGame } = CONTENT.games;
  const [isSpinning, setIsSpinning] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [wonVoucher, setWonVoucher] = useState(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWonVoucher(null);

    const totalSteps = 14 + Math.floor(Math.random() * wheelGame.vouchers.length);
    let step = 0;

    const tick = () => {
      step += 1;
      const nextIdx = (activeIdx + step) % wheelGame.vouchers.length;
      setActiveIdx(nextIdx);
      sfx.playSoftPop(0.95 + (step / totalSteps) * 0.35);

      if (step < totalSteps) {
        const delay = 55 + Math.pow(step / totalSteps, 2) * 190;
        timeoutRef.current = setTimeout(tick, delay);
      } else {
        setIsSpinning(false);
        setWonVoucher(wheelGame.vouchers[nextIdx]);
        sfx.playChime();
        sfx.vibrate([18, 30, 20]);
        confetti({
          particleCount: 44,
          spread: 75,
          origin: { y: 0.65 },
          colors: CONTENT.palette.confettiWarm,
          disableForReducedMotion: true,
        });
      }
    };

    tick();
  };

  const currentVoucher = wheelGame.vouchers[activeIdx];

  return (
    <div className="text-center">
      <p className="text-xs leading-relaxed text-slate-300/85">{wheelGame.subtitle}</p>

      <div className="relative mt-4 overflow-hidden rounded-2xl border border-dashed border-warm-gold/45 bg-gradient-to-br from-[#1C1626] via-[#281A24] to-[#1A1320] p-5 shadow-inner">
        <span className="font-mono text-[10px] tracking-[0.22em] text-warm-gold uppercase">
          {currentVoucher.code}
        </span>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentVoucher.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.14 }}
            className="mt-2 min-h-[78px] flex flex-col items-center justify-center"
          >
            <h3 className="font-serif text-xl font-normal text-warm-cream">
              {currentVoucher.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300/85">
              {currentVoucher.detail}
            </p>
          </motion.div>
        </AnimatePresence>

        {wonVoucher && !isSpinning && (
          <p className="mt-3 border-t border-white/10 pt-2.5 font-mono text-[10px] text-warm-peach">
            {wheelGame.redeemNote}
          </p>
        )}
      </div>

      <motion.button
        type="button"
        onClick={handleSpin}
        disabled={isSpinning}
        whileTap={{ scale: 0.95 }}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-warm-gold via-warm-peach to-warm-coral px-6 py-3.5 text-xs font-semibold text-midnight-950 shadow-[0_10px_28px_rgba(255,145,115,0.35)] disabled:opacity-70"
      >
        <Gift className="h-4 w-4" />
        {isSpinning ? wheelGame.spinningLabel : wheelGame.spinLabel}
      </motion.button>
    </div>
  );
}

/* =========================================================================
   CONTENEDOR PRINCIPAL DE JUEGOS
   ========================================================================= */
export function GamesSection({ sfx }) {
  const { games } = CONTENT;
  const [activeTab, setActiveTab] = useState('who');

  const handleTabChange = (tabId) => {
    if (tabId === activeTab) return;
    setActiveTab(tabId);
    sfx.playSoftPop(1.08);
    sfx.vibrate(10);
  };

  return (
    <section id="juegos" className="relative px-5 py-24">
      <div className="mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-warm-gold uppercase">
            <Gamepad2 className="h-3.5 w-3.5" />
            {games.eyebrow}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-light text-white sm:text-4xl">
            {games.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300/80">
            {games.subtitle}
          </p>
        </motion.div>

        {/* Selector de los 3 mini-juegos */}
        <div className="mt-8 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-midnight-950/65 p-1.5 backdrop-blur-md">
          {games.tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`relative rounded-xl py-2.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-midnight-950 font-semibold'
                    : 'text-slate-300/85 hover:text-warm-cream'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeGameTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-warm-gold via-warm-peach to-warm-coral"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Consola de juego */}
        <div className="mt-5 rounded-[2rem] border border-white/12 bg-midnight-900/75 p-5 shadow-[0_22px_55px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {activeTab === 'who' && <WhoGame sfx={sfx} />}
              {activeTab === 'memory' && <MemoryCoupleGame sfx={sfx} />}
              {activeTab === 'wheel' && <VoucherWheelGame sfx={sfx} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
