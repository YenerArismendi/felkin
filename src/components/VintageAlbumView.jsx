import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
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
 * 4 esquineros fotográficos clásicos de álbum antiguo (triángulos oscuros con filete dorado).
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
      <span className="pointer-events-none absolute top-2.5 left-2.5 h-7 w-7 rounded-tl-md border-t-2 border-l-2 border-[#D4AF6A]/85" />
      <span className="pointer-events-none absolute top-2.5 right-2.5 h-7 w-7 rounded-tr-md border-t-2 border-r-2 border-[#D4AF6A]/85" />
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-7 w-7 rounded-bl-md border-b-2 border-l-2 border-[#D4AF6A]/85" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-7 w-7 rounded-br-md border-b-2 border-r-2 border-[#D4AF6A]/85" />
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

const pageTurnVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir > 0 ? 48 : -48,
    rotateY: dir > 0 ? 14 : -14,
  }),
  center: {
    opacity: 1,
    x: 0,
    rotateY: 0,
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir > 0 ? -48 : 48,
    rotateY: dir > 0 ? -14 : 14,
  }),
};

export function VintageAlbumView({ sfx, onBack }) {
  const { album, meta } = CONTENT;
  const [isOpen, setIsOpen] = useState(false);
  const [pageIdx, setPageIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [imgErrorMap, setImgErrorMap] = useState({});
  const [lightboxMoment, setLightboxMoment] = useState(null);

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

  const currentPage = pages[pageIdx];

  const handleOpenBook = () => {
    sfx.playChime();
    sfx.vibrate([14, 28, 16]);
    setIsOpen(true);
  };

  const handleCloseBook = () => {
    sfx.playSoftPop(0.88);
    sfx.vibrate(10);
    setIsOpen(false);
  };

  const goPage = (nextIdx) => {
    if (nextIdx < 0 || nextIdx >= pages.length || nextIdx === pageIdx) return;
    setDirection(nextIdx > pageIdx ? 1 : -1);
    setPageIdx(nextIdx);
    sfx.playSoftPop(nextIdx > pageIdx ? 1.08 : 0.94);
    sfx.vibrate(10);
  };

  const handleSwipeEnd = (_, info) => {
    if (info.offset.x < -55 || info.velocity.x < -380) {
      goPage(pageIdx + 1);
    } else if (info.offset.x > 55 || info.velocity.x > 380) {
      goPage(pageIdx - 1);
    }
  };

  return (
    <div className="relative min-h-[100svh] w-full overflow-x-hidden bg-[#120B09] text-[#F5EBD8] px-4 pt-20 pb-14">
      {/* Luz cálida de escritorio antiguo sobre madera oscura */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(95% 65% at 50% 15%, rgba(212, 163, 98, 0.18) 0%, rgba(44, 24, 18, 0.58) 48%, rgba(16, 10, 8, 1) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-md flex-col items-center">
        {/* Encabezado sutil */}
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
              exit={{ opacity: 0, scale: 0.95, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[348px]"
            >
              {/* Cinta marcadora burdeos colgando abajo */}
              <div
                aria-hidden="true"
                className="absolute -bottom-7 right-12 h-12 w-5 bg-gradient-to-b from-[#8A2E2B] to-[#561816] shadow-lg"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)' }}
              />

              {/* Canto de hojas envejecidas en el borde derecho */}
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 -right-2.5 w-3.5 rounded-r-md border-y border-r border-[#BDA885]/70"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, #EDE0C7 0px, #EDE0C7 1.5px, #C6B18B 1.5px, #C6B18B 3px)',
                }}
              />

              {/* Cubierta de cuero */}
              <motion.button
                type="button"
                onClick={handleOpenBook}
                whileTap={{ scale: 0.985 }}
                className="group relative flex min-h-[480px] w-full flex-col justify-between overflow-hidden rounded-r-[1.5rem] rounded-l-md border border-[#5D3C2F] bg-gradient-to-br from-[#3D221E] via-[#291513] to-[#1A0D0C] p-6 pl-10 text-left shadow-[0_32px_75px_rgba(0,0,0,0.8)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
              >
                {/* Lomo cosido con nervios clásicos */}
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

                <div className="relative flex flex-1 flex-col items-center justify-between rounded-xl border border-dashed border-[#D4AF6A]/40 px-4 py-7 text-center">
                  <span className="font-mono text-[9px] tracking-[0.26em] text-[#D4AF6A]/85 uppercase">
                    {album.coverEyebrow}
                  </span>

                  {/* Placa central grabada en oro viejo */}
                  <div className="my-5 w-full rounded-xl border border-[#D4AF6A]/50 bg-[#1B0E0D]/80 px-4 py-6 shadow-inner">
                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF6A]/50 bg-[#D4AF6A]/10 text-[#E6C584]">
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <h2 className="font-serif text-3xl font-normal tracking-tight text-[#F5E3C3]">
                      {album.coverTitle}
                    </h2>
                    <div className="mx-auto my-3 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#D4AF6A]/75 to-transparent" />
                    <p className="font-hand text-xl text-[#E6C999]">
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
               ÁLBUM ABIERTO: ÍNDICE DE PESTAÑAS + HOJA DE PERGAMINO ANTIGUO
               =============================================================== */
            <motion.div
              key="open-album"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              {/* Pestañas índice estilo separadores antiguos arriba del libro */}
              <div className="mb-2 flex items-center justify-center gap-1.5 px-2">
                {pages.map((p, idx) => {
                  const isCurrent = idx === pageIdx;
                  const isPrimary = p.type === 'moment' && p.data.isPrimary;
                  return (
                    <button
                      key={p.type === 'moment' ? p.data.id : 'blank'}
                      type="button"
                      onClick={() => goPage(idx)}
                      className={`inline-flex items-center gap-1 rounded-t-xl border-x border-t px-3 py-1.5 font-mono text-[10px] font-semibold transition-colors ${
                        isCurrent
                          ? 'border-[#C9B38C] bg-[#F3E7CF] text-[#3B261B] shadow-sm'
                          : 'border-[#5A3A2E]/70 bg-[#261512]/80 text-[#CBB592]/80 hover:text-[#F5E3C3]'
                      }`}
                    >
                      {isPrimary && <Star className="h-2.5 w-2.5 fill-current text-[#B57B2C]" />}
                      {p.type === 'blank' ? '+' : p.roman}
                    </button>
                  );
                })}
              </div>

              {/* Marco de cubierta de cuero + borde de hojas apiladas */}
              <div
                className="relative rounded-[1.45rem] border border-[#5D3C2F] bg-[#2B1714] p-2.5 shadow-[0_30px_75px_rgba(0,0,0,0.8)]"
                style={{ perspective: 1100 }}
              >
                {/* Hoja de pergamino crema envejecido */}
                <div
                  className="relative overflow-hidden rounded-[1.05rem] border border-[#C6AE84] bg-[#F3E6CE] text-[#2F2119] shadow-inner"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 18% 12%, rgba(255, 250, 238, 0.72), transparent 52%), radial-gradient(circle at 86% 88%, rgba(182, 143, 92, 0.28), transparent 55%)',
                  }}
                >
                  {/* Sombra del pliegue / lomo izquierdo */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#876745]/35 via-[#A48460]/12 to-transparent"
                  />
                  {/* Sombra fina de hojas debajo en el borde derecho */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-2 right-0 w-1.5 border-l border-[#C5AF89]/60 bg-[#E6D5B7]"
                  />

                  <div className="relative m-2.5 rounded-lg border border-[#B89D72]/60 p-4 pl-5">
                    {/* Cabecera de hoja: número romano + sello de tipo */}
                    <div className="flex items-center justify-between gap-2 border-b border-[#B89D72]/50 pb-2.5">
                      <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#6D5038] uppercase">
                        PÁGINA {currentPage.roman}
                      </span>

                      {currentPage.type === 'moment' ? (
                        <span
                          className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.14em] uppercase ${
                            currentPage.data.isPrimary
                              ? 'border border-[#A46D28]/60 bg-[#B88234]/15 text-[#7A4B12]'
                              : 'border border-[#8E6B4A]/40 bg-[#8E6B4A]/10 text-[#6F523B]'
                          }`}
                        >
                          {currentPage.data.stampLabel}
                        </span>
                      ) : (
                        <span className="rounded border border-[#8E6B4A]/40 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-[#6F523B]">
                          HOJA NUEVA
                        </span>
                      )}
                    </div>

                    {/* Hoja deslizable / volteable con animación 3D ligera */}
                    <AnimatePresence mode="wait" custom={direction}>
                      {currentPage.type === 'moment' ? (
                        <motion.div
                          key={currentPage.data.id}
                          custom={direction}
                          variants={pageTurnVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                          drag="x"
                          dragConstraints={{ left: 0, right: 0 }}
                          dragElastic={0.22}
                          onDragEnd={handleSwipeEnd}
                          className="pt-5 touch-pan-y will-change-transform"
                        >
                          {/* Fotografía montada en papel fotográfico + cinta washi + 4 esquineros */}
                          <div className="relative mx-auto w-full max-w-[296px] -rotate-[0.7deg] bg-[#FBF6EC] p-2.5 shadow-[0_10px_24px_rgba(48,30,18,0.24)] ring-1 ring-[#C9B38C]/85">
                            {/* Cinta adhesiva vintage translúcida arriba */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-2.5 left-1/2 z-20 h-5 w-20 -translate-x-1/2 -rotate-2 border border-[#D4C09B]/60 bg-[#E8D8B9]/75 shadow-sm backdrop-blur-[1px]"
                            />

                            <PhotoCorners />

                            {currentPage.data.image &&
                            !imgErrorMap[currentPage.data.id] ? (
                              <button
                                type="button"
                                onClick={() => {
                                  sfx.playSoftPop(1.1);
                                  setLightboxMoment(currentPage.data);
                                }}
                                className="block aspect-[4/3] w-full overflow-hidden bg-[#2A1D17] focus:outline-none"
                              >
                                <img
                                  src={currentPage.data.image}
                                  alt={currentPage.data.title}
                                  onError={() =>
                                    setImgErrorMap((prev) => ({
                                      ...prev,
                                      [currentPage.data.id]: true,
                                    }))
                                  }
                                  className="h-full w-full object-cover sepia-[0.12] contrast-[1.03]"
                                />
                              </button>
                            ) : (
                              <div
                                className={`relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${currentPage.data.tint} p-4 text-center text-[#F6E8D2]`}
                              >
                                {/* Sello postal circular en la esquina */}
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute top-2.5 right-2.5 flex h-12 w-12 rotate-12 flex-col items-center justify-center rounded-full border border-dashed border-[#F0D39A]/50 font-mono text-[7px] leading-tight text-[#F0D39A]/80 uppercase"
                                >
                                  <span>{currentPage.data.dateStamp}</span>
                                </span>

                                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6C584]/45 bg-black/25">
                                  {currentPage.data.isPrimary ? (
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

                            {/* Pie manuscrito debajo de la foto */}
                            <p className="mt-2 text-center font-hand text-[1.2rem] leading-tight text-[#563D2D]">
                              {currentPage.data.handwrittenNote}
                            </p>
                          </div>

                          {/* Zona de escritura estilo libreta rayada antigua */}
                          <div className="mt-6 text-left">
                            <h3 className="font-serif text-[1.45rem] leading-snug font-normal text-[#2A1B14]">
                              {currentPage.data.title}
                            </h3>

                            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6B4E37]">
                              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium">
                                <Calendar className="h-3.5 w-3.5 text-[#8E5B3A]" />
                                {currentPage.data.date}
                              </span>
                              <span className="inline-flex items-center gap-1.5 font-medium">
                                <MapPin className="h-3.5 w-3.5 text-[#9B483D]" />
                                {currentPage.data.location}
                              </span>
                            </div>

                            <div
                              className="mt-3.5 rounded-lg border border-[#C9B38C]/55 bg-[#EFE2C6]/65 px-3.5 py-3"
                              style={{
                                backgroundImage:
                                  'repeating-linear-gradient(transparent, transparent 25px, rgba(168, 138, 98, 0.22) 25px, rgba(168, 138, 98, 0.22) 26px)',
                              }}
                            >
                              <p className="text-sm leading-[26px] text-[#3F2C21]">
                                {currentPage.data.description}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="blank-page"
                          custom={direction}
                          variants={pageTurnVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                          drag="x"
                          dragConstraints={{ left: 0, right: 0 }}
                          dragElastic={0.22}
                          onDragEnd={handleSwipeEnd}
                          className="py-7 text-center touch-pan-y will-change-transform"
                        >
                          <div className="relative mx-auto flex aspect-[4/3] w-full max-w-[290px] flex-col items-center justify-center border border-dashed border-[#A68B64] bg-[#EFE0C4]/75 p-5">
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
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <p className="mt-2.5 text-center font-mono text-[10px] text-[#CBB592]/70">
                {album.swipeHint}
              </p>

              {/* Navegación inferior de páginas */}
              <div className="mt-3 flex items-center justify-between gap-3">
                <motion.button
                  type="button"
                  onClick={() => goPage(pageIdx - 1)}
                  disabled={pageIdx === 0}
                  whileTap={{ scale: 0.94 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/35 bg-[#241411] px-4 py-2.5 text-xs font-medium text-[#EFE0C4] disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Anterior
                </motion.button>

                <span className="font-mono text-[11px] text-[#CBB592]">
                  Hoja {pageIdx + 1} / {pages.length}
                </span>

                <motion.button
                  type="button"
                  onClick={() => goPage(pageIdx + 1)}
                  disabled={pageIdx === pages.length - 1}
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

        {/* Botón para volver a la historia principal */}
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

      {/* Lightbox cuando la página ya tiene fotografía real */}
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
