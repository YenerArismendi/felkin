import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { CONTENT } from '../data/content';

/**
 * 4 esquineros fotográficos clásicos de álbum antiguo.
 */
function PhotoCorners() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 -left-1.5 z-20 h-6 w-6 bg-[#2A1B14] shadow-sm"
        style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 -right-1.5 z-20 h-6 w-6 bg-[#2A1B14] shadow-sm"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 -left-1.5 z-20 h-6 w-6 bg-[#2A1B14] shadow-sm"
        style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 -right-1.5 z-20 h-6 w-6 bg-[#2A1B14] shadow-sm"
        style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
      />
    </>
  );
}

/**
 * Esquineros metálicos de latón envejecido para la portada de cuero.
 */
function BrassBookCorners() {
  return (
    <>
      <span className="pointer-events-none absolute top-3 left-3 h-7 w-7 rounded-tl-xl border-t-2 border-l-2 border-[#D4AF6A]/85" />
      <span className="pointer-events-none absolute top-3 right-3 h-7 w-7 rounded-tr-xl border-t-2 border-r-2 border-[#D4AF6A]/85" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-7 w-7 rounded-bl-xl border-b-2 border-l-2 border-[#D4AF6A]/85" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-7 w-7 rounded-br-xl border-b-2 border-r-2 border-[#D4AF6A]/85" />
    </>
  );
}

function toRoman(num) {
  const numerals = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let n = num;
  let out = '';
  for (const [val, sym] of numerals) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out || 'I';
}

/**
 * Hoja física de papel pergamino envejecido (bordes suaves, sin rigidez cuadrada).
 */
function AlbumPaperSheet({
  page,
  album,
  imgErrorMap,
  onImgError,
  onOpenLightbox,
  canGoNext,
  onCornerFlip,
  interactive = true,
}) {
  return (
    <div
      className="relative min-h-[548px] w-full overflow-hidden rounded-r-[1.6rem] rounded-l-[0.45rem] border border-[#C6AE84]/90 bg-[#F3E6CE] text-[#2F2119] shadow-[inset_0_0_28px_rgba(140,104,64,0.22)]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 20% 14%, rgba(255, 250, 238, 0.78), transparent 54%), radial-gradient(circle at 86% 88%, rgba(182, 143, 92, 0.28), transparent 56%)',
      }}
    >
      {/* Sombra suave del pliegue / lomo izquierdo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-9 bg-gradient-to-r from-[#6E5033]/40 via-[#9E7C56]/14 to-transparent"
      />
      {/* Filo suave de hojas debajo en el borde derecho */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-3 right-0 w-1.5 rounded-r-full bg-gradient-to-l from-[#D5C09C] to-transparent"
      />

      {/* Contenido de la hoja con márgenes orgánicos */}
      <div className="relative p-5 pl-7 pb-11">
        {/* Cabecera sutil de página */}
        <div className="flex items-center justify-between gap-2 border-b border-[#B89D72]/45 pb-2.5">
          <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#6D5038] uppercase">
            PÁGINA {page.roman}
          </span>

          {page.type === 'moment' ? (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.13em] uppercase ${page.data.isPrimary
                ? 'border border-[#A46D28]/55 bg-[#B88234]/15 text-[#7A4B12]'
                : 'border border-[#8E6B4A]/35 bg-[#8E6B4A]/10 text-[#6F523B]'
                }`}
            >
              {page.data.stampLabel}
            </span>
          ) : (
            <span className="rounded-full border border-[#8E6B4A]/35 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-[#6F523B]">
              HOJA NUEVA
            </span>
          )}
        </div>

        {page.type === 'moment' ? (
          <div className="pt-5">
            {/* Fotografía montada con cinta vintage + 4 esquineros */}
            <div className="relative mx-auto w-full max-w-[290px] -rotate-[0.8deg] rounded-sm bg-[#FBF6EC] p-2.5 shadow-[0_12px_26px_rgba(48,30,18,0.22)] ring-1 ring-[#C9B38C]/80">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 z-20 h-5 w-20 -translate-x-1/2 -rotate-2 rounded-[2px] border border-[#D4C09B]/60 bg-[#E8D8B9]/75 shadow-sm"
              />
              <PhotoCorners />

              {page.data.image && !imgErrorMap[page.data.id] ? (
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => interactive && onOpenLightbox(page.data)}
                  className="block aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#2A1D17] focus:outline-none"
                >
                  <img
                    src={page.data.image}
                    alt={page.data.title}
                    onError={() => onImgError(page.data.id)}
                    className="h-full w-full object-cover sepia-[0.12] contrast-[1.03]"
                  />
                </button>
              ) : (
                <div
                  className={`relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-[2px] bg-gradient-to-br ${page.data.tint} p-4 text-center text-[#F6E8D2]`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2.5 right-2.5 flex h-12 w-12 rotate-12 flex-col items-center justify-center rounded-full border border-dashed border-[#F0D39A]/50 font-mono text-[7px] leading-tight text-[#F0D39A]/80 uppercase"
                  >
                    <span>{page.data.dateStamp}</span>
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6C584]/45 bg-black/25">
                    {page.data.isPrimary ? (
                      <Heart className="h-5 w-5 fill-[#F0D39A] text-[#F0D39A]" />
                    ) : (
                      <Camera className="h-5 w-5 text-[#F0D39A]" />
                    )}
                  </div>
                  <span className="mt-2.5 font-hand text-xl text-[#FBF0DC]">
                    {album.photoPlaceholderLabel}
                  </span>
                  <span className="mt-0.5 max-w-[26ch] font-mono text-[8.5px] tracking-[0.12em] text-[#E6D3B5]/75 uppercase">
                    {album.photoPlaceholderHint}
                  </span>
                </div>
              )}

              <p className="mt-2 text-center font-hand text-[1.18rem] leading-tight text-[#563D2D]">
                {page.data.handwrittenNote}
              </p>
            </div>

            {/* Nota escrita a mano / libreta rayada */}
            <div className="mt-5 text-left">
              <h3 className="font-serif text-[1.42rem] leading-snug font-normal text-[#2A1B14]">
                {page.data.title}
              </h3>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6B4E37]">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium">
                  <Calendar className="h-3.5 w-3.5 text-[#8E5B3A]" />
                  {page.data.date}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <MapPin className="h-3.5 w-3.5 text-[#9B483D]" />
                  {page.data.location}
                </span>
              </div>

              <div
                className="mt-3 rounded-xl border border-[#C9B38C]/50 bg-[#EFE2C6]/65 px-3.5 py-2.5"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(transparent, transparent 25px, rgba(168, 138, 98, 0.22) 25px, rgba(168, 138, 98, 0.22) 26px)',
                }}
              >
                <p className="text-sm leading-[26px] text-[#3F2C21]">
                  {page.data.description}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-10 text-center">
            <div className="relative mx-auto flex aspect-[4/3] w-full max-w-[288px] flex-col items-center justify-center rounded-sm border border-dashed border-[#A68B64] bg-[#EFE0C4]/75 p-5">
              <PhotoCorners />
              <Heart className="h-7 w-7 text-[#9B483D]/70" />
              <p className="mt-3 font-hand text-2xl text-[#5A4030]">
                Aquí irá nuestra próxima foto…
              </p>
            </div>

            <h3 className="mt-6 font-serif text-xl text-[#2F2119]">
              {album.emptyPageTitle}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5C4434]">
              {album.emptyPageNote}
            </p>
          </div>
        )}
      </div>

      {/* Esquina inferior derecha suavemente curvada (toque directo para pasar hoja) */}
      {interactive && canGoNext && (
        <button
          type="button"
          onClick={onCornerFlip}
          aria-label="Pasar a la siguiente página"
          className="group absolute bottom-0 right-0 z-20 h-14 w-14 overflow-hidden rounded-br-[1.6rem] focus:outline-none"
        >
          <span
            className="absolute bottom-0 right-0 h-11 w-11 rounded-tl-[1.1rem] bg-gradient-to-tl from-[#C5AB82] via-[#E5D3B3] to-[#FAF1E2] shadow-[-4px_-4px_12px_rgba(45,28,16,0.22)] transition-transform duration-300 ease-out group-hover:scale-115"
            style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
          />
        </button>
      )}
    </div>
  );
}

/**
 * Reverso crema suave de la hoja de pergamino (visible cuando la hoja supera los 90°).
 */
function AlbumPaperBackFace() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full min-h-[548px] w-full items-center justify-center overflow-hidden rounded-l-[1.6rem] rounded-r-[0.45rem] border border-[#C2AA80] bg-[#E9D9BA] shadow-[inset_0_0_32px_rgba(120,86,50,0.26)]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 75% 25%, rgba(255, 248, 232, 0.55), transparent 55%), linear-gradient(90deg, rgba(112, 80, 48, 0.14) 0%, transparent 25%, rgba(92, 62, 34, 0.25) 100%)',
      }}
    >
      {/* Sutil marca de agua del papel antiguo */}
      <div className="flex flex-col items-center opacity-30 text-[#6D4E35]">
        <Heart className="h-7 w-7 fill-[#60A5FA]/70 text-[#3B82F6]/80" />
        <span className="mt-2 font-serif text-lg italic tracking-[0.1em]">
          {CONTENT.meta.signatureWord}
        </span>
        <span className="mt-0.5 font-hand text-xl">25 · XI · 2026</span>
      </div>
    </div>
  );
}

export function VintageAlbumView({ sfx, onBack }) {
  const { album, meta } = CONTENT;
  const [isOpen, setIsOpen] = useState(false);
  const [pageIdx, setPageIdx] = useState(0);
  // turnState = null | { underIdx, turningIdx, targetIdx }
  const [turnState, setTurnState] = useState(null);
  const [imgErrorMap, setImgErrorMap] = useState({});
  const [lightboxMoment, setLightboxMoment] = useState(null);

  // Un solo MotionValue continuo (0 = hoja plana, 1 = hoja completamente volteada hacia el lomo)
  const turnProgress = useMotionValue(0);
  const animControlsRef = useRef(null);
  const dragSessionRef = useRef(null);

  // Curva física orgánica: rotación + ligero arqueo flexible (skewY) + brillo viajero + sombra suave
  const sheetRotateY = useTransform(turnProgress, [0, 1], [0, -168]);
  const sheetSkewY = useTransform(turnProgress, [0, 0.28, 0.65, 1], [0, -4.2, -2.4, 0]);
  const sheetScaleY = useTransform(turnProgress, [0, 0.45, 1], [1, 1.018, 0.99]);
  const sheetOpacity = useTransform(turnProgress, [0, 0.82, 0.96, 1], [1, 1, 0.45, 0]);
  const sheenX = useTransform(turnProgress, [0, 0.5, 1], ['95%', '10%', '-95%']);
  const sheenOpacity = useTransform(turnProgress, [0, 0.18, 0.52, 0.85, 1], [0, 0.55, 0.65, 0.25, 0]);
  const underShadowOpacity = useTransform(turnProgress, [0, 0.22, 0.62, 1], [0.05, 0.44, 0.22, 0]);
  const underShadowScaleX = useTransform(turnProgress, [0, 0.55, 1], [1, 0.55, 0.12]);

  const pages = [
    ...album.moments.map((m, i) => ({
      type: 'moment',
      roman: m.romanPage || toRoman(i + 1),
      data: m,
    })),
    {
      type: 'blank',
      roman: toRoman(album.moments.length + 1),
    },
  ];

  const displayedIdx = turnState ? turnState.targetIdx : pageIdx;

  const stopRunningAnim = () => {
    if (animControlsRef.current) {
      animControlsRef.current.stop();
      animControlsRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (animControlsRef.current) {
        animControlsRef.current.stop();
      }
    };
  }, []);

  const handleOpenBook = () => {
    sfx.playChime();
    sfx.vibrate([14, 28, 16]);
    setIsOpen(true);
  };

  const handleCloseBook = () => {
    stopRunningAnim();
    sfx.playPageTurn();
    sfx.vibrate(10);
    setTurnState(null);
    turnProgress.set(0);
    setIsOpen(false);
  };

  const animateFluidTurn = (targetIdx, initialProgress = null) => {
    const currentBase = turnState ? turnState.targetIdx : pageIdx;
    if (targetIdx < 0 || targetIdx >= pages.length || targetIdx === currentBase) return;

    stopRunningAnim();
    const isForward = targetIdx > currentBase;

    const underIdx = isForward ? targetIdx : currentBase;
    const turningIdx = isForward ? currentBase : targetIdx;

    sfx.playPageTurn();
    sfx.vibrate(10);

    setTurnState({ underIdx, turningIdx, targetIdx });

    const startP = initialProgress !== null ? initialProgress : isForward ? 0 : 1;
    const endP = isForward ? 1 : 0;
    turnProgress.set(startP);

    const remaining = Math.abs(endP - startP);
    const duration = Math.max(0.38, remaining * 0.84);

    animControlsRef.current = animate(turnProgress, endP, {
      duration,
      ease: [0.22, 0.82, 0.22, 1],
      onComplete: () => {
        animControlsRef.current = null;
        setPageIdx(targetIdx);
        setTurnState(null);
        turnProgress.set(0);
      },
    });
  };

  // Arrastre interactivo real con el dedo: la hoja sigue tu pulgar y gira fluidamente
  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    if (turnState) return;
    dragSessionRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      mode: null, // 'forward' | 'backward' | 'vertical'
      targetIdx: null,
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragSessionRef.current;
    if (!drag) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.mode) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
        drag.mode = 'vertical';
        return;
      }
      if (dx < -10 && pageIdx < pages.length - 1) {
        drag.mode = 'forward';
        drag.targetIdx = pageIdx + 1;
        setTurnState({
          underIdx: pageIdx + 1,
          turningIdx: pageIdx,
          targetIdx: pageIdx + 1,
        });
      } else if (dx > 10 && pageIdx > 0) {
        drag.mode = 'backward';
        drag.targetIdx = pageIdx - 1;
        turnProgress.set(0.95);
        setTurnState({
          underIdx: pageIdx,
          turningIdx: pageIdx - 1,
          targetIdx: pageIdx - 1,
        });
      } else {
        return;
      }
    }

    if (drag.mode === 'vertical') return;

    const width = 260;
    if (drag.mode === 'forward') {
      const p = Math.min(Math.max(-dx / width, 0), 0.92);
      turnProgress.set(p);
    } else if (drag.mode === 'backward') {
      const p = Math.min(Math.max(1 - dx / width, 0.08), 1);
      turnProgress.set(p);
    }
  };

  const finishPointerDrag = () => {
    const drag = dragSessionRef.current;
    dragSessionRef.current = null;
    if (!drag || !drag.mode || drag.mode === 'vertical') return;

    const p = turnProgress.get();

    if (drag.mode === 'forward') {
      if (p > 0.16) {
        // Completa el giro hacia adelante desde donde soltaste el dedo
        sfx.playPageTurn();
        sfx.vibrate(10);
        animControlsRef.current = animate(turnProgress, 1, {
          duration: Math.max(0.32, (1 - p) * 0.72),
          ease: [0.22, 0.82, 0.22, 1],
          onComplete: () => {
            animControlsRef.current = null;
            setPageIdx(drag.targetIdx);
            setTurnState(null);
            turnProgress.set(0);
          },
        });
      } else {
        // Vuelve suavemente a descansar plana
        animControlsRef.current = animate(turnProgress, 0, {
          duration: 0.3,
          ease: [0.22, 1, 0.36, 1],
          onComplete: () => {
            animControlsRef.current = null;
            setTurnState(null);
            turnProgress.set(0);
          },
        });
      }
    } else if (drag.mode === 'backward') {
      if (p < 0.84) {
        // Completa el regreso de la página anterior
        sfx.playPageTurn();
        sfx.vibrate(10);
        animControlsRef.current = animate(turnProgress, 0, {
          duration: Math.max(0.32, p * 0.72),
          ease: [0.22, 0.82, 0.22, 1],
          onComplete: () => {
            animControlsRef.current = null;
            setPageIdx(drag.targetIdx);
            setTurnState(null);
            turnProgress.set(0);
          },
        });
      } else {
        animControlsRef.current = animate(turnProgress, 1, {
          duration: 0.28,
          ease: [0.22, 1, 0.36, 1],
          onComplete: () => {
            animControlsRef.current = null;
            setTurnState(null);
            turnProgress.set(0);
          },
        });
      }
    }
  };

  const markImgError = (id) => {
    setImgErrorMap((prev) => ({ ...prev, [id]: true }));
  };

  const openLightbox = (moment) => {
    sfx.playSoftPop(1.1);
    setLightboxMoment(moment);
  };

  const underIdx = turnState ? turnState.underIdx : pageIdx;

  return (
    <div className="relative min-h-[100svh] w-full overflow-x-hidden bg-[#120B09] text-[#F5EBD8] px-4 pt-20 pb-14">
      {/* Iluminación cálida tipo lámpara de escritorio antiguo */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(95% 65% at 50% 15%, rgba(212, 163, 98, 0.18) 0%, rgba(44, 24, 18, 0.58) 48%, rgba(16, 10, 8, 1) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-md flex-col items-center">
        <div className="mb-5 text-center">
          <span className="font-mono text-[10px] tracking-[0.26em] text-[#D4AF6A]/85 uppercase">
            {meta.sealText}
          </span>
          <h1 className="mt-1 font-serif text-2xl font-light text-[#F7ECDA]">
            {album.coverTitle}
          </h1>
        </div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* ===============================================================
               PORTADA CERRADA: LIBRO DE CUERO ANTIGUO CON LATÓN Y CINTA
               =============================================================== */
            <motion.div
              key="closed-cover"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{
                opacity: 0,
                rotateY: -55,
                skewY: -3,
                transition: { duration: 0.55, ease: [0.22, 0.82, 0.22, 1] },
              }}
              style={{ transformOrigin: 'left center', perspective: 1500 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[348px]"
            >
              {/* Cinta marcadora burdeos */}
              <div
                aria-hidden="true"
                className="absolute -bottom-7 right-12 h-12 w-5 bg-gradient-to-b from-[#8A2E2B] to-[#561816] shadow-lg"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)' }}
              />

              {/* Canto de hojas envejecidas a la derecha */}
              <div
                aria-hidden="true"
                className="absolute top-4 bottom-4 -right-2.5 w-3.5 rounded-r-xl border-y border-r border-[#BDA885]/70"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, #EDE0C7 0px, #EDE0C7 1.5px, #C6B18B 1.5px, #C6B18B 3px)',
                }}
              />

              <motion.button
                type="button"
                onClick={handleOpenBook}
                whileTap={{ scale: 0.985 }}
                className="group relative flex min-h-[480px] w-full flex-col justify-between overflow-hidden rounded-r-[1.8rem] rounded-l-lg border border-[#5D3C2F] bg-gradient-to-br from-[#3D221E] via-[#291513] to-[#1A0D0C] p-6 pl-10 text-left shadow-[0_32px_75px_rgba(0,0,0,0.8)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-7 border-r border-black/55 bg-gradient-to-r from-[#170B0A] via-[#351D19] to-[#20110F]"
                >
                  {[16, 36, 60, 82].map((pct) => (
                    <span
                      key={pct}
                      style={{ top: `${pct}%` }}
                      className="absolute inset-x-0.5 h-1.5 rounded-full bg-gradient-to-b from-[#D4AF6A]/50 via-[#5E3B2B] to-black/65"
                    />
                  ))}
                </div>

                <BrassBookCorners />

                <div className="relative flex flex-1 flex-col items-center justify-between rounded-2xl border border-dashed border-[#D4AF6A]/40 px-4 py-7 text-center">
                  <span className="font-mono text-[9px] tracking-[0.26em] text-[#D4AF6A]/85 uppercase">
                    {album.coverEyebrow}
                  </span>

                  <div className="my-5 w-full rounded-2xl border border-[#D4AF6A]/50 bg-[#1B0E0D]/80 px-4 py-6 shadow-inner">
                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF6A]/50 bg-[#D4AF6A]/10 text-[#E6C584]">
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <h2 className="font-serif text-3xl font-normal tracking-tight text-[#F5E3C3]">
                      {album.coverTitle}
                    </h2>
                    <div className="mx-auto my-3 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#D4AF6A]/75 to-transparent" />
                    <div className="inline-flex items-center justify-center gap-2">
                      <span className="font-serif text-lg italic tracking-[0.08em] text-[#F5E3C3]">
                        {meta.signatureWord}
                      </span>
                      <Heart
                        aria-hidden="true"
                        className="h-4 w-4 fill-[#60A5FA] text-[#93C5FD] drop-shadow-[0_0_8px_rgba(96,165,250,0.7)]"
                      />
                    </div>
                    <p className="mt-1.5 font-hand text-xl text-[#E6C999]">
                      {album.coverDate}
                    </p>
                    <p className="mt-2 font-mono text-[9px] tracking-[0.18em] text-[#C8AE86]/80 uppercase">
                      {album.moments.length} páginas preparadas
                    </p>
                  </div>

                  <p className="max-w-[26ch] text-xs leading-relaxed text-[#D8C5A8]/85">
                    {album.coverSubtitle}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/65 bg-[#D4AF6A]/18 px-5 py-2.5 text-xs font-semibold text-[#F5DB9F] transition-colors group-hover:bg-[#D4AF6A]/28">
                    <Sparkles className="h-3.5 w-3.5" />
                    {album.openButton}
                  </span>
                </div>
              </motion.button>
            </motion.div>
          ) : (
            /* ===============================================================
               ÁLBUM ABIERTO CON PASO DE HOJA FLUIDO (ARRABIO REAL + REVERSO)
               =============================================================== */
            <motion.div
              key="open-album"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              {/* Separadores índice arriba del álbum */}
              <div className="mb-2 flex items-center justify-center gap-1.5 px-2">
                {pages.map((p, idx) => {
                  const isCurrent = idx === displayedIdx;
                  const isPrimary = p.type === 'moment' && p.data.isPrimary;
                  return (
                    <button
                      key={p.type === 'moment' ? p.data.id : 'blank'}
                      type="button"
                      onClick={() => animateFluidTurn(idx)}
                      className={`inline-flex items-center gap-1 rounded-t-xl border-x border-t px-3 py-1.5 font-mono text-[10px] font-semibold transition-colors ${isCurrent
                        ? 'border-[#C9B38C] bg-[#F3E7CF] text-[#3B261B] shadow-sm'
                        : 'border-[#5A3A2E]/70 bg-[#261512]/80 text-[#CBB592]/80 hover:text-[#F5E3C3]'
                        }`}
                    >
                      {isPrimary && (
                        <Star className="h-2.5 w-2.5 fill-current text-[#B57B2C]" />
                      )}
                      {p.type === 'blank' ? '+' : p.roman}
                    </button>
                  );
                })}
              </div>

              {/* Cubierta de cuero con lomo físico a la izquierda */}
              <div className="relative rounded-r-[1.95rem] rounded-l-lg border border-[#5D3C2F] bg-[#2B1714] p-2.5 pl-4 shadow-[0_32px_75px_rgba(0,0,0,0.82)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-3.5 rounded-l-lg border-r border-black/50 bg-gradient-to-r from-[#180C0A] via-[#3A201B] to-[#23120F]"
                />

                {/* Escenario 3D de papel flexible */}
                <div
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={finishPointerDrag}
                  onPointerCancel={finishPointerDrag}
                  className="relative w-full select-none touch-pan-y"
                  style={{ perspective: 1800 }}
                >
                  {/* HOJA INFERIOR (revelada progresivamente al levantarse la superior) */}
                  <div className="relative z-10">
                    <AlbumPaperSheet
                      page={pages[underIdx]}
                      album={album}
                      imgErrorMap={imgErrorMap}
                      onImgError={markImgError}
                      onOpenLightbox={openLightbox}
                      canGoNext={!turnState && underIdx < pages.length - 1}
                      onCornerFlip={() => animateFluidTurn(underIdx + 1)}
                      interactive={!turnState}
                    />
                  </div>

                  {/* SOMBRA ORGÁNICA PROYECTADA sobre la hoja inferior */}
                  {turnState && (
                    <motion.div
                      aria-hidden="true"
                      style={{
                        opacity: underShadowOpacity,
                        scaleX: underShadowScaleX,
                        transformOrigin: '0% 50%',
                      }}
                      className="pointer-events-none absolute inset-0 z-20 rounded-r-[1.6rem] rounded-l-[0.45rem] will-change-[transform,opacity]"
                    >
                      <div
                        className="h-full w-full rounded-r-[1.6rem] rounded-l-[0.45rem]"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(28, 16, 9, 0.72) 0%, rgba(28, 16, 9, 0.28) 45%, transparent 100%)',
                        }}
                      />
                    </motion.div>
                  )}

                  {/* HOJA SUPERIOR CON CURVATURA FLEXIBLE + REVERSO DE PAPEL CREMA */}
                  {turnState && (
                    <motion.div
                      style={{
                        rotateY: sheetRotateY,
                        skewY: sheetSkewY,
                        scaleY: sheetScaleY,
                        opacity: sheetOpacity,
                        transformOrigin: '0% 50%',
                        transformStyle: 'preserve-3d',
                      }}
                      className="pointer-events-none absolute inset-0 z-30 will-change-transform"
                    >
                      {/* Cara frontal de la hoja que gira */}
                      <div
                        className="relative h-full w-full"
                        style={{ backfaceVisibility: 'hidden' }}
                      >
                        <AlbumPaperSheet
                          page={pages[turnState.turningIdx]}
                          album={album}
                          imgErrorMap={imgErrorMap}
                          onImgError={markImgError}
                          onOpenLightbox={openLightbox}
                          canGoNext={false}
                          interactive={false}
                        />

                        {/* Brillo curvo viajero que simula la flexibilidad del papel */}
                        <motion.div
                          aria-hidden="true"
                          style={{ opacity: sheenOpacity }}
                          className="pointer-events-none absolute inset-0 overflow-hidden rounded-r-[1.6rem] rounded-l-[0.45rem]"
                        >
                          <motion.div
                            style={{ x: sheenX }}
                            className="h-full w-[70%] will-change-transform"
                          >
                            <div
                              className="h-full w-full"
                              style={{
                                background:
                                  'linear-gradient(90deg, transparent 0%, rgba(255, 250, 236, 0.42) 38%, rgba(64, 42, 24, 0.28) 72%, transparent 100%)',
                              }}
                            />
                          </motion.div>
                        </motion.div>
                      </div>

                      {/* Reverso de papel pergamino visible al cruzar los 90° */}
                      <div
                        className="absolute inset-0 h-full w-full"
                        style={{
                          transform: 'rotateY(180deg)',
                          backfaceVisibility: 'hidden',
                        }}
                      >
                        <AlbumPaperBackFace />
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              <p className="mt-2.5 text-center font-mono text-[10px] text-[#CBB592]/75">
                Arrastra suavemente la hoja o toca la esquina doblada
              </p>

              {/* Navegación inferior */}
              <div className="mt-3 flex items-center justify-between gap-3">
                <motion.button
                  type="button"
                  onClick={() => animateFluidTurn(displayedIdx - 1)}
                  disabled={displayedIdx === 0}
                  whileTap={{ scale: 0.94 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/35 bg-[#241411] px-4 py-2.5 text-xs font-medium text-[#EFE0C4] disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Anterior
                </motion.button>

                <span className="font-mono text-[11px] text-[#CBB592]">
                  Hoja {displayedIdx + 1} / {pages.length}
                </span>

                <motion.button
                  type="button"
                  onClick={() => animateFluidTurn(displayedIdx + 1)}
                  disabled={displayedIdx === pages.length - 1}
                  whileTap={{ scale: 0.94 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/35 bg-[#241411] px-4 py-2.5 text-xs font-medium text-[#EFE0C4] disabled:opacity-35"
                >
                  Siguiente
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </div>

              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={handleCloseBook}
                  className="font-mono text-[11px] text-[#CBB592]/80 underline underline-offset-4 hover:text-[#F5E3C3]"
                >
                  {album.closeButton}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={onBack}
          whileTap={{ scale: 0.95 }}
          className="mt-9 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-medium text-[#E9DAC0] hover:border-[#D4AF6A]/50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {meta.backToStoryLabel}
        </motion.button>
      </div>

      {/* Lightbox cuando la página ya tiene foto */}
      <AnimatePresence>
        {lightboxMoment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxMoment(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-[#C9B38C]/50 bg-[#F3E7CF] p-3.5 text-[#2F2119] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxMoment(null)}
                aria-label="Cerrar fotografía"
                className="absolute top-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxMoment.image}
                alt={lightboxMoment.title}
                className="max-h-[65vh] w-full rounded-lg object-cover"
              />
              <div className="pt-3 px-1">
                <p className="font-hand text-2xl text-[#4E3628]">
                  {lightboxMoment.title} — {lightboxMoment.date}
                </p>
                <p className="mt-1 text-xs text-[#6B4E37]">
                  {lightboxMoment.location}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
