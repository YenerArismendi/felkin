import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gamepad2, Gift, RotateCcw, Sparkles, Timer, Trophy } from 'lucide-react';
import { CONTENT } from '../data/content';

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
   JUEGO 2: ATRAPA TUS CHISPAS (15 segundos)
   ========================================================================= */
function SparksArcadeGame({ sfx }) {
  const { sparksGame } = CONTENT.games;
  const [phase, setPhase] = useState('idle'); // idle | playing | done
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [sparkPos, setSparkPos] = useState({ x: 50, y: 50, id: 1, golden: false });

  const moveSpark = () => {
    setSparkPos({
      x: 16 + Math.random() * 68,
      y: 18 + Math.random() * 64,
      id: Date.now() + Math.random(),
      golden: Math.random() > 0.72,
    });
  };

  useEffect(() => {
    if (phase !== 'playing') return undefined;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setPhase('done');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'done') {
      setBest((prev) => Math.max(prev, score));
      sfx.playChime();
      confetti({
        particleCount: 42,
        spread: 75,
        origin: { y: 0.62 },
        colors: CONTENT.palette.confettiWarm,
        disableForReducedMotion: true,
      });
    }
  }, [phase, score, sfx]);

  const startGame = () => {
    sfx.playBoomSoft();
    sfx.vibrate(15);
    setScore(0);
    setTimeLeft(15);
    moveSpark();
    setPhase('playing');
  };

  const catchSpark = () => {
    if (phase !== 'playing') return;
    const pts = sparkPos.golden ? 2 : 1;
    setScore((s) => s + pts);
    if (sparkPos.golden) {
      sfx.playSparkle();
      sfx.vibrate([12, 20, 12]);
    } else {
      sfx.playSoftPop(1.15);
      sfx.vibrate(10);
    }
    moveSpark();
  };

  const rank =
    [...sparksGame.ranks].reverse().find((r) => score >= r.min) || sparksGame.ranks[0];

  return (
    <div>
      {/* Barra de marcador */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/8 bg-midnight-950/65 p-2.5 text-center font-mono">
        <div>
          <span className="block text-[9px] text-slate-400 uppercase">{sparksGame.timeLabel}</span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-100">
            <Timer className="h-3.5 w-3.5 text-warm-peach" />
            {timeLeft}s
          </span>
        </div>
        <div>
          <span className="block text-[9px] text-slate-400 uppercase">{sparksGame.scoreLabel}</span>
          <span className="text-sm font-semibold text-warm-gold">{score}</span>
        </div>
        <div>
          <span className="block text-[9px] text-slate-400 uppercase">{sparksGame.bestLabel}</span>
          <span className="text-sm font-semibold text-warm-peach">{Math.max(best, score)}</span>
        </div>
      </div>

      {/* Tablero de chispas */}
      <div className="relative mt-4 h-[230px] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-midnight-950 via-[#121626] to-[#1E1420] select-none">
        {phase === 'idle' && (
          <div className="flex h-full flex-col items-center justify-center px-5 text-center">
            <Sparkles className="h-8 w-8 text-warm-gold" />
            <h3 className="mt-3 font-serif text-xl text-warm-cream">{sparksGame.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300/85">
              {sparksGame.subtitle}
            </p>
            <motion.button
              type="button"
              onClick={startGame}
              whileTap={{ scale: 0.94 }}
              className="mt-5 rounded-full bg-gradient-to-r from-warm-gold to-warm-coral px-6 py-2.5 text-xs font-semibold text-midnight-950 shadow-lg"
            >
              {sparksGame.startLabel}
            </motion.button>
          </div>
        )}

        {phase === 'playing' && (
          <motion.button
            key={sparkPos.id}
            type="button"
            onPointerDown={catchSpark}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 460, damping: 20 }}
            style={{
              left: `${sparkPos.x}%`,
              top: `${sparkPos.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            aria-label="Atrapar chispa"
            className={`absolute flex h-14 w-14 items-center justify-center rounded-full shadow-lg will-change-transform ${
              sparkPos.golden
                ? 'border-2 border-white bg-gradient-to-br from-[#FFF3C4] via-warm-gold to-warm-coral shadow-[0_0_28px_rgba(246,196,109,0.85)]'
                : 'border border-warm-gold/70 bg-gradient-to-br from-warm-gold via-warm-peach to-warm-rose shadow-[0_0_22px_rgba(255,145,115,0.65)]'
            }`}
          >
            <span className="font-mono text-xs font-bold text-midnight-950">
              {sparkPos.golden ? '+2' : '✦'}
            </span>
          </motion.button>
        )}

        {phase === 'done' && (
          <div className="flex h-full flex-col items-center justify-center px-5 text-center">
            <span className="font-mono text-[10px] tracking-[0.2em] text-warm-gold uppercase">
              {score} chispas atrapadas
            </span>
            <h3 className="mt-2 font-serif text-2xl text-warm-cream">{rank.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300/85">
              {rank.note}
            </p>
            <motion.button
              type="button"
              onClick={startGame}
              whileTap={{ scale: 0.94 }}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-warm-gold/45 bg-warm-gold/15 px-5 py-2.5 text-xs font-semibold text-warm-gold"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {sparksGame.retryLabel}
            </motion.button>
          </div>
        )}
      </div>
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

      {/* Tarjeta tipo boleto / cupón */}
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
              {activeTab === 'sparks' && <SparksArcadeGame sfx={sfx} />}
              {activeTab === 'wheel' && <VoucherWheelGame sfx={sfx} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

