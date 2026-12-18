import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Camera, Heart, MapPin, Plus, Sparkles, X } from 'lucide-react';
import { CONTENT } from '../data/content';

function MomentCard({ moment, placeholderLabel, placeholderHint, onOpenLightbox, sfx }) {
  const [imgError, setImgError] = useState(false);
  const [liked, setLiked] = useState(false);

  const hasPhoto = Boolean(moment.image) && !imgError;

  const handleCardTap = () => {
    if (hasPhoto) {
      sfx.playSoftPop(1.1);
      onOpenLightbox(moment);
    } else {
      sfx.playSparkle();
      sfx.vibrate(14);
      setLiked(true);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-6"
    >
      {/* Punto en la línea de tiempo */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-7 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-warm-gold bg-midnight-950 shadow-[0_0_14px_rgba(246,196,109,0.8)]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-warm-gold" />
      </span>

      <div className="overflow-hidden rounded-[1.85rem] border border-white/12 bg-[#141422]/85 p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.42)] backdrop-blur-xl">
        {/* Marco fotográfico estilo álbum (muestra imagen real o marco reservado elegante) */}
        <motion.button
          type="button"
          onClick={handleCardTap}
          whileTap={{ scale: 0.985 }}
          className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[1.3rem] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold/70"
        >
          {hasPhoto ? (
            <>
              <img
                src={moment.image}
                alt={moment.title}
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 will-change-transform"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
            </>
          ) : (
            <div
              className={`relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${moment.accentGradient} p-5 text-center`}
            >
              {/* Esquinas de visor fotográfico */}
              <span className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 border-t-2 border-l-2 border-warm-cream/40 rounded-tl-sm" />
              <span className="pointer-events-none absolute top-3.5 right-3.5 h-4 w-4 border-t-2 border-r-2 border-warm-cream/40 rounded-tr-sm" />
              <span className="pointer-events-none absolute bottom-3.5 left-3.5 h-4 w-4 border-b-2 border-l-2 border-warm-cream/40 rounded-bl-sm" />
              <span className="pointer-events-none absolute bottom-3.5 right-3.5 h-4 w-4 border-b-2 border-r-2 border-warm-cream/40 rounded-br-sm" />

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-white/12 text-warm-cream backdrop-blur-sm">
                {liked ? (
                  <Heart className="h-5 w-5 fill-warm-gold text-warm-gold" />
                ) : (
                  <Camera className="h-5 w-5" />
                )}
              </div>

              <span className="mt-3 font-serif text-base italic text-warm-cream">
                {placeholderLabel}
              </span>
              <span className="mt-1 font-mono text-[10px] tracking-[0.16em] text-warm-cream/70 uppercase">
                {liked ? 'Guardado en el corazón ♥' : placeholderHint}
              </span>
            </div>
          )}

          {/* Sello de fecha estilo película analógica */}
          <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-warm-gold backdrop-blur-md">
            {moment.chapter}
          </span>
          <span className="absolute bottom-3 right-3 rounded-lg bg-black/45 px-2 py-0.5 font-mono text-[10px] tracking-[0.15em] text-warm-cream/90 backdrop-blur-md">
            {moment.dateStamp}
          </span>
        </motion.button>

        {/* Información del momento: fecha, lugar, título y descripción */}
        <div className="px-2 pt-4 pb-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-300/85">
            <span className="inline-flex items-center gap-1.5 font-mono text-warm-gold">
              <Calendar className="h-3.5 w-3.5" />
              {moment.date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-warm-peach/90">
              <MapPin className="h-3.5 w-3.5" />
              {moment.location}
            </span>
          </div>

          <h3 className="mt-3 font-serif text-2xl font-normal text-warm-cream">
            {moment.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
            {moment.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export function AlbumSection({ sfx }) {
  const { album } = CONTENT;
  const [selectedMoment, setSelectedMoment] = useState(null);
  const [upcomingTapped, setUpcomingTapped] = useState(false);

  const handleUpcomingTap = () => {
    sfx.playSparkle();
    sfx.vibrate(14);
    setUpcomingTapped((prev) => !prev);
  };

  return (
    <section id="album" className="relative px-5 py-24">
      <div className="mx-auto max-w-md">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-warm-gold uppercase">
            <Camera className="h-3 w-3" />
            {album.eyebrow}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-light text-white sm:text-4xl">
            {album.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300/80">
            {album.subtitle}
          </p>
        </motion.div>

        {/* Línea de tiempo / Álbum evolutivo */}
        <div className="relative mt-10 ml-2 border-l border-dashed border-warm-gold/30 space-y-8">
          {album.moments.map((moment) => (
            <MomentCard
              key={moment.id}
              moment={moment}
              placeholderLabel={album.photoPlaceholderLabel}
              placeholderHint={album.photoPlaceholderHint}
              onOpenLightbox={setSelectedMoment}
              sfx={sfx}
            />
          ))}

          {/* Tarjeta final "Próximo recuerdo por agregar" */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75 }}
            className="relative pl-6"
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-6 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border border-dashed border-warm-peach/70 bg-midnight-950"
            />

            <motion.button
              type="button"
              onClick={handleUpcomingTap}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-[1.75rem] border border-dashed border-warm-gold/30 bg-midnight-950/45 p-5 text-left backdrop-blur-md transition-colors hover:border-warm-gold/55"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-warm-peach uppercase">
                  {album.upcomingCard.badge}
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-warm-gold/35 bg-warm-gold/10 text-warm-gold">
                  <Plus className="h-3.5 w-3.5" />
                </span>
              </div>

              <h3 className="mt-3 font-serif text-xl italic text-warm-cream">
                {album.upcomingCard.title}
              </h3>

              <p className="mt-1.5 text-xs leading-relaxed text-slate-300/80">
                {upcomingTapped
                  ? album.upcomingCard.tapMessage
                  : album.upcomingCard.description}
              </p>

              <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
                <MapPin className="h-3 w-3 text-warm-peach/75" />
                {album.upcomingCard.location}
              </div>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Lightbox limpio cuando el recuerdo ya tenga foto real */}
      <AnimatePresence>
        {selectedMoment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMoment(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/15 bg-midnight-900 p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => {
                  sfx.playSoftPop(0.92);
                  setSelectedMoment(null);
                }}
                aria-label="Cerrar foto"
                className="absolute top-6 right-6 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md"
              >
                <X className="h-4 w-4" />
              </button>

              <img
                src={selectedMoment.image}
                alt={selectedMoment.title}
                className="max-h-[60vh] w-full rounded-[1.35rem] object-cover"
              />

              <div className="px-2 pt-4 pb-1">
                <div className="flex flex-wrap items-center gap-3 text-[11px]">
                  <span className="inline-flex items-center gap-1 font-mono text-warm-gold">
                    <Sparkles className="h-3 w-3" />
                    {selectedMoment.date}
                  </span>
                  <span className="inline-flex items-center gap-1 text-warm-peach">
                    <MapPin className="h-3 w-3" />
                    {selectedMoment.location}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-xl text-warm-cream">
                  {selectedMoment.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {selectedMoment.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

