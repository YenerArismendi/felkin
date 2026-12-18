import React from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

/**
 * AtmosphereBackdrop
 * -------------------------------------------------------------------------
 * Escenario ambiental fijo sincronizado al scroll.
 * Solo anima `opacity` y `transform` (GPU-composited) para mantener 60 FPS
 * constantes en dispositivos móviles sin repaints pesados.
 *
 * Narrativa cromática:
 *  - 0.00 → 0.30 : Azul medianoche y pizarra serena (Su calma / Él)
 *  - 0.35 → 0.68 : Explosión cálida coral, melocotón y dorado (Su energía / Ella)
 *  - 0.72 → 1.00 : Equilibrio crepuscular azul profundo + horizonte dorado (Fusión)
 */
export function AtmosphereBackdrop({ scrollYProgress }) {
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  // Capa 1: Calma nocturna (se atenúa parcialmente en el pico cálido, vuelve en la fusión)
  const calmOpacity = useTransform(smoothProgress, [0, 0.35, 0.6, 0.9], [1, 0.5, 0.25, 0.75]);

  // Capa 2: Calidez vibrante (alcanza su clímax en la sección de Energía y Razones)
  const warmOpacity = useTransform(smoothProgress, [0.16, 0.42, 0.68, 0.92], [0, 0.92, 0.85, 0.45]);
  const warmScale = useTransform(smoothProgress, [0.16, 0.55, 1], [0.92, 1.06, 1]);

  // Capa 3: Fusión armónica final (equilibrio dorado + azul profundo)
  const fusionOpacity = useTransform(smoothProgress, [0.68, 0.88, 1], [0, 0.85, 1]);

  // Barra superior ultrafina de progreso de lectura
  const progressScaleX = smoothProgress;

  return (
    <>
      {/* Hilo de progreso superior */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-white/5 pointer-events-none">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-slate-400 via-warm-peach to-warm-gold"
          style={{ scaleX: progressScaleX }}
        />
      </div>

      {/* Capas atmosféricas de fondo (solo transform y opacity) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 overflow-hidden bg-[#07090F] pointer-events-none"
      >
        {/* Capa 0: Base serena (azul medianoche profundo) */}
        <motion.div
          className="absolute inset-0 will-change-[opacity]"
          style={{
            opacity: calmOpacity,
            background:
              'radial-gradient(120% 80% at 50% 0%, rgba(30, 41, 66, 0.72) 0%, rgba(11, 16, 27, 0.92) 55%, rgba(7, 9, 15, 1) 100%)',
          }}
        />

        {/* Capa 1: Oleada cálida (dorado, coral y melocotón) */}
        <motion.div
          className="absolute -inset-[10%] will-change-[transform,opacity]"
          style={{
            opacity: warmOpacity,
            scale: warmScale,
            background:
              'radial-gradient(85% 65% at 50% 32%, rgba(255, 138, 101, 0.34) 0%, rgba(244, 114, 154, 0.22) 38%, rgba(42, 20, 32, 0.88) 76%, rgba(15, 12, 20, 0.98) 100%)',
          }}
        />

        {/* Halo solar suave que desciende ligeramente con el scroll */}
        <motion.div
          className="absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-[transform,opacity]"
          style={{
            opacity: warmOpacity,
            background:
              'radial-gradient(circle, rgba(246, 196, 109, 0.24) 0%, rgba(255, 125, 107, 0.12) 45%, transparent 72%)',
          }}
        />

        {/* Capa 2: Equilibrio final (calma nocturna sosteniendo luz dorada) */}
        <motion.div
          className="absolute inset-0 will-change-[opacity]"
          style={{
            opacity: fusionOpacity,
            background:
              'radial-gradient(95% 75% at 50% 85%, rgba(246, 196, 109, 0.28) 0%, rgba(255, 145, 115, 0.16) 35%, rgba(15, 22, 41, 0.92) 72%, rgba(8, 11, 20, 1) 100%)',
          }}
        />

        {/* Textura geométrica minimalista (cuadrícula sutil sin costo de GPU) */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255, 246, 235, 0.9) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>
    </>
  );
}

