import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ChevronDown,
  ChevronUp,
  Gift,
  Heart,
  Maximize2,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { CONTENT } from '../data/content';

const STORAGE_KEY = 'felkin_heart_catcher_v1';
const MAX_LIVES = 2;

function loadCatcherProgress(allVoucherIds) {
  const fallback = {
    remainingBag: [...allVoucherIds],
    unlockedIds: [],
    lastWonId: null,
    gamesWon: 0,
    bestTimeSec: null,
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const validIds = new Set(allVoucherIds);
    const remainingBag = Array.isArray(parsed.remainingBag)
      ? parsed.remainingBag.filter((id) => validIds.has(id))
      : [...allVoucherIds];
    const unlockedIds = Array.isArray(parsed.unlockedIds)
      ? parsed.unlockedIds.filter((id) => validIds.has(id))
      : [];
    return {
      remainingBag: remainingBag.length > 0 ? remainingBag : [...allVoucherIds],
      unlockedIds,
      lastWonId: validIds.has(parsed.lastWonId) ? parsed.lastWonId : null,
      gamesWon: typeof parsed.gamesWon === 'number' ? parsed.gamesWon : 0,
      bestTimeSec: typeof parsed.bestTimeSec === 'number' ? parsed.bestTimeSec : null,
    };
  } catch {
    return fallback;
  }
}

function saveCatcherProgress(progress) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Modo incógnito o almacenamiento bloqueado
  }
}

function getLevelFromFill(fill) {
  if (fill >= 85) return 5;
  if (fill >= 65) return 4;
  if (fill >= 40) return 3;
  if (fill >= 20) return 2;
  return 1;
}

/**
 * Corazón azul protagonista en el centro que se va llenando en vivo (0% → 100%).
 */
function BlueFillingHeart({ percent, pulseTick, large = false }) {
  const clamped = Math.min(Math.max(percent, 0), 100);
  const clipY = 92 - (clamped / 100) * 82;

  return (
    <motion.div
      key={pulseTick}
      initial={{ scale: pulseTick > 0 ? 1.09 : 1 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 360, damping: 18 }}
      className="pointer-events-none relative flex flex-col items-center justify-center select-none"
    >
      <svg
        viewBox="0 0 100 100"
        className={
          large
            ? 'h-44 w-44 drop-shadow-[0_0_36px_rgba(59,130,246,0.45)]'
            : 'h-28 w-28 drop-shadow-[0_0_24px_rgba(59,130,246,0.38)]'
        }
        aria-hidden="true"
      >
        <defs>
          <clipPath id={large ? 'blueHeartClipLg' : 'blueHeartClipSm'}>
            <rect
              x="0"
              y={clipY}
              width="100"
              height={100 - clipY}
              style={{ transition: 'y 220ms ease-out, height 220ms ease-out' }}
            />
          </clipPath>
          <linearGradient
            id={large ? 'blueHeartGradLg' : 'blueHeartGradSm'}
            x1="0"
            y1="1"
            x2="0.35"
            y2="0"
          >
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="52%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#93C5FD" />
          </linearGradient>
        </defs>

        {/* Silueta azul translúcida */}
        <path
          d="M50 88 C50 88 12 64 12 35 C12 20 23 11 35 11 C43 11 48 16 50 21 C52 16 57 11 65 11 C77 11 88 20 88 35 C88 64 50 88 50 88 Z"
          fill="rgba(59, 130, 246, 0.06)"
          stroke="rgba(147, 197, 253, 0.45)"
          strokeWidth="2.2"
        />

        {/* Relleno azul luminoso subiendo desde abajo */}
        <path
          d="M50 88 C50 88 12 64 12 35 C12 20 23 11 35 11 C43 11 48 16 50 21 C52 16 57 11 65 11 C77 11 88 20 88 35 C88 64 50 88 50 88 Z"
          fill={`url(#${large ? 'blueHeartGradLg' : 'blueHeartGradSm'})`}
          fillOpacity="0.9"
          clipPath={`url(#${large ? 'blueHeartClipLg' : 'blueHeartClipSm'})`}
        />
      </svg>

      <span
        className={`absolute font-mono font-bold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] ${
          large ? 'text-xl' : 'text-sm'
        }`}
      >
        {Math.round(clamped)}%
      </span>
    </motion.div>
  );
}

export function HeartCatcherGame({ sfx }) {
  const { catcherGame } = CONTENT.games;
  const allVoucherIds = useMemo(
    () => catcherGame.vouchers.map((v) => v.id),
    [catcherGame.vouchers]
  );

  const [progress, setProgress] = useState(() => loadCatcherProgress(allVoucherIds));
  const progressRef = useRef(progress);
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [phase, setPhase] = useState('idle'); // idle | playing | won | lost
  const [fillPercent, setFillPercent] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [level, setLevel] = useState(1);
  const [pulseTick, setPulseTick] = useState(0);
  const [damageFlash, setDamageFlash] = useState(false);
  const [statusBanner, setStatusBanner] = useState(null);
  const [wonVoucher, setWonVoucher] = useState(null);
  const [lastTimeSec, setLastTimeSec] = useState(null);
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);
  const [runId, setRunId] = useState(0);

  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const bannerTimerRef = useRef(null);

  const gameRef = useRef({
    width: 360,
    height: 540,
    paddleX: 180,
    paddleW: 86,
    paddleH: 14,
    items: [],
    particles: [],
    spawnTimer: 0.35,
    fill: 0,
    lives: MAX_LIVES,
    level: 1,
    invulnUntil: 0,
    startTime: 0,
    keys: { left: false, right: false },
    active: false,
  });

  const showTempBanner = useCallback((text) => {
    setStatusBanner(text);
    if (bannerTimerRef.current) clearTimeout(bannerTimerRef.current);
    bannerTimerRef.current = setTimeout(() => {
      setStatusBanner(null);
    }, 1500);
  }, []);

  useEffect(() => {
    return () => {
      if (bannerTimerRef.current) clearTimeout(bannerTimerRef.current);
    };
  }, []);

  // Bloquea scroll de fondo mientras está en pantalla completa
  useEffect(() => {
    if (!isFullscreen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isFullscreen]);

  const awardNextVoucher = useCallback(
    (elapsedSec) => {
      const prev = progressRef.current;
      let bag = [...prev.remainingBag];
      if (bag.length === 0) {
        bag = allVoucherIds.filter((id) => id !== prev.lastWonId);
        if (bag.length === 0) bag = [...allVoucherIds];
      }

      const pickIdx = Math.floor(Math.random() * bag.length);
      const pickedId = bag[pickIdx];
      const nextBag = bag.filter((id) => id !== pickedId);

      const nextUnlocked = prev.unlockedIds.includes(pickedId)
        ? prev.unlockedIds
        : [...prev.unlockedIds, pickedId];

      const nextBest =
        prev.bestTimeSec === null
          ? elapsedSec
          : Math.min(prev.bestTimeSec, elapsedSec);

      const updated = {
        remainingBag: nextBag,
        unlockedIds: nextUnlocked,
        lastWonId: pickedId,
        gamesWon: prev.gamesWon + 1,
        bestTimeSec: nextBest,
      };

      progressRef.current = updated;
      saveCatcherProgress(updated);
      setProgress(updated);

      const voucherObj =
        catcherGame.vouchers.find((v) => v.id === pickedId) ||
        catcherGame.vouchers[0];
      setWonVoucher(voucherObj);
    },
    [allVoucherIds, catcherGame.vouchers]
  );

  // Teclado opcional en escritorio
  useEffect(() => {
    if (!isFullscreen || phase !== 'playing') return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') gameRef.current.keys.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd') gameRef.current.keys.right = true;
    };
    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') gameRef.current.keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd') gameRef.current.keys.right = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [isFullscreen, phase]);

  // Motor 60 FPS en pantalla completa con dificultad creciente y 2 oportunidades
  useEffect(() => {
    if (!isFullscreen || phase !== 'playing') return undefined;

    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const g = gameRef.current;

    const syncCanvasSize = () => {
      const rect = stage.getBoundingClientRect();
      const width = Math.max(280, Math.floor(rect.width));
      const height = Math.max(380, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      g.width = width;
      g.height = height;
      g.paddleW = Math.min(96, Math.max(78, width * 0.23));
      g.paddleX = Math.max(g.paddleW / 2 + 8, Math.min(width - g.paddleW / 2 - 8, g.paddleX));
    };

    syncCanvasSize();
    g.paddleX = g.width / 2;
    g.items = [];
    g.particles = [];
    g.spawnTimer = 0.35;
    g.fill = 0;
    g.lives = MAX_LIVES;
    g.level = 1;
    g.invulnUntil = 0;
    g.startTime = performance.now();
    g.active = true;

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(syncCanvasSize);
      resizeObserver.observe(stage);
    }
    window.addEventListener('resize', syncCanvasSize);

    const spawnParticles = (x, y, color, count = 9) => {
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 60 + Math.random() * 110;
        g.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 40,
          life: 1,
          size: 2.2 + Math.random() * 2.6,
          color,
        });
      }
    };

    const spawnFallingItem = (elapsedSec) => {
      const lvl = g.level;
      // Probabilidad de nube oscura sube con el nivel (18% en Nv.1 → 38% en Nv.5)
      const cloudChance = Math.min(0.38, 0.17 + (lvl - 1) * 0.052);
      const roll = Math.random();

      let kind = 'spark';
      if (roll < cloudChance) kind = 'cloud';
      else if (roll < cloudChance + 0.1) kind = 'star';
      else if (roll < cloudChance + 0.44) kind = 'blueHeart';

      // Incremento real y progresivo de velocidad conforme avanza el juego
      const speedMultiplier =
        1 + (g.fill / 100) * 0.85 + Math.min(elapsedSec / 55, 0.48);

      const baseSpeed =
        kind === 'star'
          ? 210
          : kind === 'cloud'
            ? 168 + lvl * 12
            : 145 + Math.random() * 48;

      // En nivel 3+ algunas nubes se mecen suavemente para exigir mejores reflejos
      const swayAmp = kind === 'cloud' && lvl >= 3 ? 22 + lvl * 6 : 0;

      g.items.push({
        x: 26 + Math.random() * (g.width - 52),
        baseX: 0,
        y: -20,
        vy: baseSpeed * speedMultiplier,
        radius: kind === 'cloud' ? 15 : kind === 'star' ? 13 : 12,
        kind,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 3.0,
        swayAmp,
        swayPhase: Math.random() * Math.PI * 2,
      });
      g.items[g.items.length - 1].baseX = g.items[g.items.length - 1].x;
    };

    const drawMiniHeart = (x, y, size, fillStyle, glowColor) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 12;
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      ctx.moveTo(0, size * 0.35);
      ctx.bezierCurveTo(0, -size * 0.25, -size, -size * 0.25, -size, size * 0.25);
      ctx.bezierCurveTo(-size, size * 0.75, 0, size * 1.05, 0, size * 1.25);
      ctx.bezierCurveTo(0, size * 1.05, size, size * 0.75, size, size * 0.25);
      ctx.bezierCurveTo(size, -size * 0.25, 0, -size * 0.25, 0, size * 0.35);
      ctx.fill();
      ctx.restore();
    };

    const drawStar = (x, y, r, rot, fillColor, glowColor) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 12;
      ctx.fillStyle = fillColor;
      ctx.beginPath();
      for (let i = 0; i < 4; i += 1) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.lineTo(
          Math.cos(a + Math.PI / 4) * (r * 0.38),
          Math.sin(a + Math.PI / 4) * (r * 0.38)
        );
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawStormCloud = (x, y) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.shadowColor = 'rgba(239, 68, 68, 0.35)';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(-8, 2, 7.5, 0, Math.PI * 2);
      ctx.arc(0, -3, 9.5, 0, Math.PI * 2);
      ctx.arc(8.5, 2, 7, 0, Math.PI * 2);
      ctx.fill();
      // Pequeño rayo rojo-dorado debajo para identificar peligro al instante
      ctx.fillStyle = '#FCA5A5';
      ctx.beginPath();
      ctx.moveTo(1, 3);
      ctx.lineTo(-3, 10);
      ctx.lineTo(0.5, 10);
      ctx.lineTo(-2, 16);
      ctx.lineTo(4, 8.5);
      ctx.lineTo(0.5, 8.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let lastTs = performance.now();

    const loop = (now) => {
      if (!g.active) return;
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const elapsedSec = (now - g.startTime) / 1000;

      const keySpeed = 380;
      if (g.keys.left) g.paddleX -= keySpeed * dt;
      if (g.keys.right) g.paddleX += keySpeed * dt;
      g.paddleX = Math.max(
        g.paddleW / 2 + 8,
        Math.min(g.width - g.paddleW / 2 - 8, g.paddleX)
      );

      // Frecuencia de caída también acelera progresivamente
      g.spawnTimer -= dt;
      if (g.spawnTimer <= 0) {
        spawnFallingItem(elapsedSec);
        const minInterval = 0.28;
        const baseInterval = 0.72 - (g.fill / 100) * 0.3 - Math.min(elapsedSec / 90, 0.14);
        g.spawnTimer = Math.max(minInterval, baseInterval);
      }

      const paddleY = Math.max(120, g.height - 84);
      const paddleLeft = g.paddleX - g.paddleW / 2;
      const paddleRight = g.paddleX + g.paddleW / 2;

      for (let i = g.items.length - 1; i >= 0; i -= 1) {
        const it = g.items[i];
        it.y += it.vy * dt;
        it.rot += it.vrot * dt;

        if (it.swayAmp > 0) {
          it.swayPhase += dt * 3.1;
          it.x = Math.max(
            24,
            Math.min(g.width - 24, it.baseX + Math.sin(it.swayPhase) * it.swayAmp)
          );
        }

        const hitY =
          it.y + it.radius >= paddleY - 4 && it.y - it.radius <= paddleY + g.paddleH;
        const hitX =
          it.x + it.radius * 0.72 >= paddleLeft &&
          it.x - it.radius * 0.72 <= paddleRight;

        if (hitY && hitX) {
          g.items.splice(i, 1);

          if (it.kind === 'cloud') {
            if (now >= g.invulnUntil) {
              g.lives -= 1;
              g.invulnUntil = now + 1150;
              setLives(g.lives);
              sfx.playBoomSoft();
              sfx.vibrate([35, 45, 35]);
              spawnParticles(it.x, paddleY, '#F87171', 14);

              setDamageFlash(true);
              setTimeout(() => setDamageFlash(false), 320);

              if (g.lives <= 0) {
                g.active = false;
                setPhase('lost');
                return;
              }
              showTempBanner('¡Cuidado! Te queda 1 oportunidad');
            }
          } else {
            // Valores más largos y progresivos para que la partida sea más emocionante
            const gain = it.kind === 'star' ? 10 : it.kind === 'blueHeart' ? 6 : 4;
            g.fill = Math.min(100, g.fill + gain);
            setFillPercent(g.fill);
            setPulseTick((t) => t + 1);

            const nextLvl = getLevelFromFill(g.fill);
            if (nextLvl > g.level) {
              g.level = nextLvl;
              setLevel(nextLvl);
              showTempBanner(`Nivel ${nextLvl} · ¡Sube la velocidad!`);
            }

            if (it.kind === 'star') {
              sfx.playSparkle();
              sfx.vibrate([12, 18, 12]);
              spawnParticles(it.x, paddleY, '#F6C46D', 12);
            } else {
              sfx.playSoftPop(1.04 + (g.fill / 100) * 0.3);
              sfx.vibrate(10);
              spawnParticles(
                it.x,
                paddleY,
                it.kind === 'blueHeart' ? '#60A5FA' : '#93C5FD',
                9
              );
            }

            if (g.fill >= 100) {
              g.active = false;
              const elapsed = Math.max(1, Math.round(elapsedSec));
              setLastTimeSec(elapsed);
              awardNextVoucher(elapsed);
              setPhase('won');
              sfx.playChime();
              sfx.vibrate([20, 40, 28]);
              confetti({
                particleCount: 68,
                spread: 85,
                origin: { y: 0.6 },
                colors: ['#60A5FA', '#93C5FD', '#F6C46D', '#FFF6EB'],
                disableForReducedMotion: true,
              });
              return;
            }
          }
          continue;
        }

        if (it.y > g.height + 28) {
          g.items.splice(i, 1);
        }
      }

      for (let i = g.particles.length - 1; i >= 0; i -= 1) {
        const p = g.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 190 * dt;
        p.life -= dt * 2.3;
        if (p.life <= 0) g.particles.splice(i, 1);
      }

      ctx.clearRect(0, 0, g.width, g.height);

      for (const it of g.items) {
        if (it.kind === 'spark') {
          drawStar(it.x, it.y, it.radius, it.rot, '#93C5FD', 'rgba(147,197,253,0.85)');
        } else if (it.kind === 'star') {
          drawStar(it.x, it.y, it.radius, it.rot, '#F6C46D', 'rgba(246,196,109,0.95)');
        } else if (it.kind === 'blueHeart') {
          drawMiniHeart(it.x, it.y - 6, 10.5, '#60A5FA', 'rgba(96,165,250,0.9)');
        } else {
          drawStormCloud(it.x, it.y);
        }
      }

      for (const p of g.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Carril sutil que marca exactamente el rango horizontal donde se mueve el soporte
      ctx.save();
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.16)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(16, paddleY + g.paddleH / 2);
      ctx.lineTo(g.width - 16, paddleY + g.paddleH / 2);
      ctx.stroke();
      ctx.restore();

      // Soporte inferior luminoso azul-dorado (parpadea brevemente durante escudo tras golpe)
      const isShielded = now < g.invulnUntil;
      const blinkVisible = !isShielded || Math.floor(now / 90) % 2 === 0;
      if (blinkVisible) {
        ctx.save();
        const grad = ctx.createLinearGradient(paddleLeft, paddleY, paddleRight, paddleY);
        grad.addColorStop(0, '#3B82F6');
        grad.addColorStop(0.5, '#93C5FD');
        grad.addColorStop(1, '#F6C46D');
        ctx.shadowColor = isShielded
          ? 'rgba(248, 113, 113, 0.7)'
          : 'rgba(96, 165, 250, 0.65)';
        ctx.shadowBlur = 16;
        ctx.fillStyle = grad;
        const r = g.paddleH / 2;
        ctx.beginPath();
        ctx.moveTo(paddleLeft + r, paddleY);
        ctx.lineTo(paddleRight - r, paddleY);
        ctx.arcTo(paddleRight, paddleY, paddleRight, paddleY + r, r);
        ctx.arcTo(paddleRight, paddleY + g.paddleH, paddleRight - r, paddleY + g.paddleH, r);
        ctx.lineTo(paddleLeft + r, paddleY + g.paddleH);
        ctx.arcTo(paddleLeft, paddleY + g.paddleH, paddleLeft, paddleY + r, r);
        ctx.arcTo(paddleLeft, paddleY, paddleLeft + r, paddleY, r);
        ctx.closePath();
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.fillRect(g.paddleX - 16, paddleY + 3.5, 32, 2.5);
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      g.active = false;
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', syncCanvasSize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [awardNextVoucher, isFullscreen, phase, runId, sfx, showTempBanner]);

  const movePaddleFromClientX = (clientX) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const relX = clientX - rect.left;
    const g = gameRef.current;
    g.paddleX = Math.max(
      g.paddleW / 2 + 8,
      Math.min(g.width - g.paddleW / 2 - 8, relX)
    );
  };

  const handleStartFullscreen = () => {
    sfx.playSoftPop(1.1);
    sfx.vibrate(14);
    setWonVoucher(null);
    setFillPercent(0);
    setLives(MAX_LIVES);
    setLevel(1);
    setPulseTick(0);
    setStatusBanner(null);
    setDamageFlash(false);
    setRunId((n) => n + 1);
    setIsFullscreen(true);
    setPhase('playing');
  };

  const handleExitFullscreen = () => {
    sfx.playSoftPop(0.92);
    gameRef.current.active = false;
    setPhase('idle');
    setIsFullscreen(false);
  };

  const unlockedVouchers = useMemo(
    () => catcherGame.vouchers.filter((v) => progress.unlockedIds.includes(v.id)),
    [catcherGame.vouchers, progress.unlockedIds]
  );

  return (
    <div>
      {/* Resumen de progreso guardado en el navegador */}
      <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-midnight-950/65 px-3.5 py-2 font-mono text-[10.5px] text-slate-300">
        <span>
          Vales:{' '}
          <strong className="text-[#93C5FD]">
            {progress.unlockedIds.length}/{catcherGame.vouchers.length}
          </strong>
        </span>
        <span>
          Victorias: <strong className="text-warm-gold">{progress.gamesWon}</strong>
        </span>
        {progress.bestTimeSec !== null && (
          <span>
            Récord: <strong className="text-slate-100">{progress.bestTimeSec}s</strong>
          </span>
        )}
      </div>

      {/* Tarjeta de entrada al reto en pantalla completa */}
      <div className="mt-3.5 flex flex-col items-center rounded-2xl border border-[#60A5FA]/25 bg-gradient-to-b from-[#0C1326] via-[#10182E] to-[#171424] px-5 py-6 text-center">
        <BlueFillingHeart percent={65} pulseTick={0} />

        <h3 className="mt-2 font-serif text-xl text-warm-cream">
          {catcherGame.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-300/90">
          {catcherGame.subtitle}
        </p>

        {/* Leyenda rápida de objetos y 2 oportunidades */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-xl border border-white/8 bg-midnight-950/60 px-3 py-2 font-mono text-[10px]">
          <span className="text-[#93C5FD]">✦ +4%</span>
          <span className="text-[#60A5FA]">♥ +6%</span>
          <span className="text-warm-gold">★ +10%</span>
          <span className="text-red-300">☁ -1 vida (2 vidas)</span>
        </div>

        <motion.button
          type="button"
          onClick={handleStartFullscreen}
          whileTap={{ scale: 0.95 }}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-warm-gold px-6 py-3.5 text-xs font-semibold text-midnight-950 shadow-[0_12px_30px_rgba(59,130,246,0.35)]"
        >
          <Maximize2 className="h-4 w-4" />
          {catcherGame.startLabel}
        </motion.button>
      </div>

      {/* Colección persistente de vales ganados (localStorage) */}
      {unlockedVouchers.length > 0 && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => {
              sfx.playSoftPop(1.04);
              setShowSavedDrawer((v) => !v);
            }}
            className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-midnight-950/60 px-3.5 py-2.5 text-xs font-medium text-warm-cream/90 hover:border-[#60A5FA]/45"
          >
            <span className="inline-flex items-center gap-2">
              <Gift className="h-3.5 w-3.5 text-[#93C5FD]" />
              {catcherGame.savedButtonLabel} ({unlockedVouchers.length}/{catcherGame.vouchers.length})
            </span>
            {showSavedDrawer ? (
              <ChevronUp className="h-4 w-4 text-slate-400" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-400" />
            )}
          </button>

          <AnimatePresence initial={false}>
            {showSavedDrawer && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="mt-2 space-y-2"
              >
                {unlockedVouchers.map((v) => (
                  <div
                    key={v.id}
                    className="rounded-xl border border-[#60A5FA]/25 bg-midnight-950/75 px-3.5 py-2.5 text-left"
                  >
                    <span className="font-mono text-[9.5px] text-[#93C5FD]">{v.code}</span>
                    <p className="font-serif text-sm text-warm-cream">{v.title}</p>
                    <p className="text-[11px] text-slate-400">{v.detail}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* ===================================================================
          MODO PANTALLA COMPLETA (Portal directo a document.body para evitar
          que backdrop-blur del card recorte o desplace el fixed inset-0)
          =================================================================== */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isFullscreen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-[90] flex h-[100dvh] w-screen flex-col bg-gradient-to-b from-[#070B16] via-[#0D152B] to-[#161326] text-slate-100"
                style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
              >
            {/* HUD superior: 2 oportunidades + nivel + cerrar */}
            <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#090E1C]/90 px-4 py-3 backdrop-blur-md">
              {/* 2 Oportunidades */}
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[10px] text-slate-400 uppercase mr-1">
                  Vidas
                </span>
                {[0, 1].map((idx) => {
                  const alive = idx < lives;
                  return (
                    <Heart
                      key={idx}
                      className={`h-4 w-4 transition-all duration-300 ${
                        alive
                          ? 'fill-[#60A5FA] text-[#93C5FD] drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]'
                          : 'text-slate-600 opacity-35 scale-90'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Nivel y porcentaje */}
              <div className="flex items-center gap-2 rounded-full border border-[#60A5FA]/30 bg-[#60A5FA]/10 px-3 py-1 font-mono text-[10.5px]">
                <span className="text-[#93C5FD] font-semibold">Nv. {level}</span>
                <span className="text-white/30">·</span>
                <span className="text-warm-gold font-semibold">{Math.round(fillPercent)}%</span>
              </div>

              {/* Cerrar pantalla completa */}
              <button
                type="button"
                onClick={handleExitFullscreen}
                aria-label="Salir del juego"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-white/35"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Escenario táctil a pantalla completa */}
            <div
              ref={stageRef}
              onPointerDown={(e) => {
                if (phase === 'playing') movePaddleFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (phase === 'playing') movePaddleFromClientX(e.clientX);
              }}
              className={`relative flex-1 w-full overflow-hidden select-none ${
                phase === 'playing' ? 'touch-none cursor-ew-resize' : ''
              }`}
            >
              {/* Destello rojo breve al perder una oportunidad */}
              <motion.div
                aria-hidden="true"
                animate={{ opacity: damageFlash ? 0.45 : 0 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-none absolute inset-0 z-20 bg-red-500/45"
              />

              {/* Corazón azul grande en el centro llenándose */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <BlueFillingHeart
                  percent={phase === 'won' ? 100 : fillPercent}
                  pulseTick={pulseTick}
                  large
                />
                {phase === 'playing' && (
                  <span className="mt-3 font-mono text-[10px] tracking-[0.16em] text-[#93C5FD]/55 uppercase">
                    {catcherGame.controlHint}
                  </span>
                )}
              </div>

              {/* Aviso flotante (subida de nivel o última vida) */}
              <AnimatePresence>
                {statusBanner && phase === 'playing' && (
                  <motion.div
                    key={statusBanner}
                    initial={{ opacity: 0, y: -12, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="pointer-events-none absolute top-4 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#93C5FD]/40 bg-[#0B1224]/90 px-4 py-1.5 font-mono text-[11px] font-semibold text-[#DBEAFE] shadow-xl backdrop-blur-md"
                  >
                    {statusBanner}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Canvas 60 FPS */}
              {phase === 'playing' && (
                <canvas
                  ref={canvasRef}
                  className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                />
              )}

              {/* PANTALLA DE DERROTA (se acabaron las 2 oportunidades) */}
              {phase === 'lost' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 z-30 flex items-center justify-center bg-[#080C18]/88 px-6 backdrop-blur-md"
                >
                  <div className="w-full max-w-sm rounded-[2rem] border border-red-400/25 bg-[#101626]/95 p-6 text-center shadow-2xl">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/15 text-red-300">
                      <ShieldAlert className="h-7 w-7" />
                    </div>
                    <span className="mt-4 block font-mono text-[10px] tracking-[0.2em] text-red-300 uppercase">
                      {catcherGame.loseBadge} · Llegaste al {Math.round(fillPercent)}%
                    </span>
                    <h3 className="mt-2 font-serif text-2xl text-warm-cream">
                      {catcherGame.loseTitle}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {catcherGame.loseSubtitle}
                    </p>

                    <div className="mt-6 flex flex-col gap-2.5">
                      <motion.button
                        type="button"
                        onClick={handleStartFullscreen}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-warm-gold px-5 py-3.5 text-xs font-semibold text-midnight-950"
                      >
                        <RotateCcw className="h-4 w-4" />
                        {catcherGame.retryLabel}
                      </motion.button>
                      <button
                        type="button"
                        onClick={handleExitFullscreen}
                        className="rounded-xl py-2.5 font-mono text-xs text-slate-400 hover:text-white"
                      >
                        Salir
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PANTALLA DE VICTORIA + VALE DE PREMIO */}
              {phase === 'won' && wonVoucher && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 z-30 flex items-center justify-center bg-[#080C18]/88 px-6 backdrop-blur-md"
                >
                  <div className="w-full max-w-sm rounded-[2rem] border border-[#60A5FA]/40 bg-gradient-to-b from-[#111B33] to-[#1A1526] p-6 text-center shadow-2xl">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.18em] text-[#93C5FD] uppercase">
                      <Sparkles className="h-3.5 w-3.5 text-warm-gold" />
                      {catcherGame.winBadge}
                    </span>

                    <div className="mt-4 rounded-2xl border border-dashed border-warm-gold/55 bg-midnight-950/75 p-5 shadow-inner">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-warm-gold uppercase">
                        {wonVoucher.code} {lastTimeSec ? `· ${lastTimeSec}s` : ''}
                      </span>
                      <h4 className="mt-2 font-serif text-2xl text-warm-cream">
                        {wonVoucher.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300/90">
                        {wonVoucher.detail}
                      </p>
                    </div>

                    <p className="mt-3 font-mono text-[10px] text-warm-peach/90">
                      {catcherGame.redeemNote}
                    </p>

                    <div className="mt-5 flex flex-col gap-2.5">
                      <motion.button
                        type="button"
                        onClick={handleStartFullscreen}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-warm-gold px-5 py-3.5 text-xs font-semibold text-midnight-950"
                      >
                        <RotateCcw className="h-4 w-4" />
                        {catcherGame.playAgainLabel}
                      </motion.button>
                      <button
                        type="button"
                        onClick={handleExitFullscreen}
                        className="rounded-xl py-2 font-mono text-xs text-slate-300 hover:text-white"
                      >
                        Volver a nuestra página
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

