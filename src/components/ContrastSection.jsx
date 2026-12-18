import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Ruler, Sparkles } from 'lucide-react';
import { CONTENT } from '../data/content';

export function ContrastSection({ sfx }) {
  const { contrast, meta } = CONTENT;
  // 0 = escala física pura (187 vs 157 cm), 100 = presencia real (su gravedad gana)
  const [gravity, setGravity] = useState(0);

  const normalized = gravity / 100;

  // Escala vertical (scaleY) de las barras: 187cm domina en modo físico,
  // pero al subir "tu gravedad", su presencia luminosa se eleva y llena el marco.
  const myScaleY = 0.96 - normalized * 0.14;
  const herScaleY = 0.74 + normalized * 0.28;

  // Inclinación de la balanza geométrica: empieza inclinada hacia 187cm (-6deg)
  // y gira decididamente hacia ella (+11deg) al activar su presencia.
  const beamTilt = -6 + normalized * 17;

  // Aura expansiva alrededor de su columna
  const auraScale = 0.7 + normalized * 0.85;
  const auraOpacity = 0.22 + normalized * 0.65;

  const activeState = useMemo(() => {
    return (
      contrast.states.find((item) => gravity <= item.maxThreshold) ||
      contrast.states[contrast.states.length - 1]
    );
  }, [contrast.states, gravity]);

  const handleModeSelect = (targetValue) => {
    setGravity(targetValue);
    sfx.vibrate(14);
    if (targetValue > 50) {
      sfx.playSparkle();
    } else {
      sfx.playSoftPop(0.95);
    }
  };

  const handleSliderChange = (e) => {
    const val = Number(e.target.value);
    const crossedMid = (gravity < 55 && val >= 55) || (gravity >= 55 && val < 55);
    setGravity(val);
    if (crossedMid) {
      sfx.playSoftPop(val >= 55 ? 1.2 : 0.9);
      sfx.vibrate(10);
    }
  };

  return (
    <section id="contraste" className="relative px-5 py-24">
      <div className="mx-auto max-w-md">
        {/* Encabezado de sección */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="font-mono text-[10px] tracking-[0.22em] text-slate-400 uppercase">
            {contrast.eyebrow}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-light text-white sm:text-4xl">
            {contrast.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {contrast.subtitle}
          </p>
        </motion.div>

        {/* Tarjeta de visualización geométrica + regla arquitectónica */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-9 overflow-hidden rounded-[2rem] border border-white/10 bg-midnight-900/65 p-5 shadow-2xl backdrop-blur-md"
        >
          {/* Botones rápidos de comparación */}
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-midnight-950/70 p-1.5 border border-white/5">
            <button
              type="button"
              onClick={() => handleModeSelect(0)}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium transition-colors ${
                gravity < 50
                  ? 'bg-slate-800 text-slate-100 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Ruler className="h-3.5 w-3.5" />
              {contrast.modes.physical}
            </button>
            <button
              type="button"
              onClick={() => handleModeSelect(100)}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium transition-colors ${
                gravity >= 50
                  ? 'bg-gradient-to-r from-warm-coral/90 to-warm-gold/90 text-midnight-950 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-warm-peach'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {contrast.modes.presence}
            </button>
          </div>

          {/* Escenario de medición */}
          <div className="relative mt-6 h-[270px] w-full select-none">
            {/* Marcas de regla lateral */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-4 left-0 right-0 flex flex-col justify-between"
            >
              {contrast.rulerMarks.map((cm) => (
                <div key={cm} className="flex items-center gap-2">
                  <span className="w-8 font-mono text-[10px] text-slate-500">
                    {cm}
                  </span>
                  <div className="h-[1px] flex-1 border-b border-dashed border-slate-700/50" />
                </div>
              ))}
            </div>

            {/* Etiqueta flotante de 30 cm (visible en escala física) */}
            <motion.div
              animate={{
                opacity: gravity < 35 ? 1 : 0,
                y: gravity < 35 ? 0 : -8,
              }}
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute top-5 right-4 z-20 rounded-full border border-slate-600/60 bg-midnight-950/85 px-2.5 py-1 font-mono text-[10px] text-slate-300"
            >
              ↕ {contrast.differenceBadge}
            </motion.div>

            {/* Dos columnas geométricas comparativas */}
            <div className="relative z-10 flex h-full items-end justify-center gap-10 pl-8 pr-2 pb-7">
              {/* Columna 1: Él (187 cm — sereno, lineal, azul pizarra) */}
              <div className="relative flex h-full w-24 flex-col items-center justify-end">
                <motion.div
                  animate={{ y: -myScaleY * 185 }}
                  transition={{ type: 'spring', stiffness: 160, damping: 22 }}
                  className="absolute bottom-0 mb-2 flex flex-col items-center"
                >
                  <span className="font-mono text-sm font-medium text-slate-200">
                    {meta.myHeightCm} cm
                  </span>
                  <span className="text-[10px] text-slate-400">{meta.myName}</span>
                </motion.div>

                <motion.div
                  animate={{ scaleY: myScaleY }}
                  transition={{ type: 'spring', stiffness: 150, damping: 22 }}
                  style={{ originY: 1 }}
                  className="relative h-[185px] w-14 rounded-t-2xl border border-slate-500/40 bg-gradient-to-t from-slate-800/90 via-slate-700/75 to-slate-500/60 shadow-inner will-change-transform"
                >
                  {/* Líneas geométricas de calma */}
                  <div className="absolute inset-x-3 top-4 h-[1px] bg-slate-300/35" />
                  <div className="absolute inset-x-4 top-7 h-[1px] bg-slate-300/20" />
                </motion.div>
              </div>

              {/* Columna 2: Ella (157 cm — cálida, brillante, gravedad expansiva) */}
              <div className="relative flex h-full w-24 flex-col items-center justify-end">
                {/* Aura luminosa detrás de ella */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    scale: auraScale,
                    opacity: auraOpacity,
                  }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  className="pointer-events-none absolute bottom-10 h-44 w-44 rounded-full will-change-[transform,opacity]"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(246, 196, 109, 0.55) 0%, rgba(255, 125, 107, 0.28) 45%, transparent 72%)',
                  }}
                />

                <motion.div
                  animate={{ y: -herScaleY * 185 }}
                  transition={{ type: 'spring', stiffness: 170, damping: 18 }}
                  className="absolute bottom-0 mb-2 flex flex-col items-center"
                >
                  <span className="font-mono text-sm font-semibold text-warm-gold">
                    {gravity > 75 ? '∞ presencia' : `${meta.herHeightCm} cm`}
                  </span>
                  <span className="text-[10px] text-warm-peach">{meta.herName}</span>
                </motion.div>

                <motion.div
                  animate={{ scaleY: herScaleY }}
                  transition={{ type: 'spring', stiffness: 165, damping: 18 }}
                  style={{ originY: 1 }}
                  className="relative h-[185px] w-14 rounded-t-2xl border border-warm-gold/60 bg-gradient-to-t from-warm-coral via-warm-peach to-warm-gold shadow-[0_0_28px_rgba(255,145,115,0.45)] will-change-transform"
                >
                  {/* Pequeño destello interior */}
                  <div className="absolute inset-x-3 top-3.5 flex justify-center">
                    <span className="h-1.5 w-6 rounded-full bg-white/75" />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Balanza de gravedad en la base */}
            <div className="absolute inset-x-6 bottom-1 flex flex-col items-center">
              <motion.div
                animate={{ rotate: beamTilt }}
                transition={{ type: 'spring', stiffness: 130, damping: 16 }}
                className="h-[3px] w-full max-w-[230px] rounded-full bg-gradient-to-r from-slate-500 via-white/80 to-warm-gold will-change-transform"
              />
              {/* Fulcro triangular */}
              <div className="mt-0.5 h-2.5 w-2.5 rotate-45 rounded-[2px] border border-white/30 bg-midnight-800" />
            </div>
          </div>

          {/* Control deslizante interactivo */}
          <div className="mt-5 px-1">
            <input
              type="range"
              min={0}
              max={100}
              value={gravity}
              onChange={handleSliderChange}
              aria-label="Comparar altura real versus presencia"
              className="gravity-slider w-full"
            />
            <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>{contrast.sliderLabelLeft}</span>
              <span className="text-warm-peach">{contrast.sliderLabelRight}</span>
            </div>
          </div>

          {/* Frase dinámica según el nivel de gravedad */}
          <div className="mt-5 min-h-[84px] rounded-2xl border border-white/8 bg-midnight-950/60 px-4 py-3.5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeState.badge}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28 }}
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-warm-gold uppercase">
                  {activeState.badge}
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {activeState.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

