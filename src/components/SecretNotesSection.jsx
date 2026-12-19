import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Mail, MailOpen } from 'lucide-react';
import { CONTENT } from '../data/content';

export function SecretNotesSection({ sfx }) {
  const { secretNotes } = CONTENT;
  const [openId, setOpenId] = useState(null);
  const [readIds, setReadIds] = useState([]);

  const handleToggleNote = (id) => {
    const isClosing = openId === id;
    setOpenId(isClosing ? null : id);

    if (!isClosing) {
      sfx.playSoftPop(1.12);
      sfx.vibrate(12);
      if (!readIds.includes(id)) {
        setReadIds((prev) => [...prev, id]);
      }
    } else {
      sfx.playSoftPop(0.92);
    }
  };

  return (
    <section id="escenas" className="relative px-5 py-24">
      <div className="mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-warm-gold uppercase">
            <Heart className="h-3 w-3" />
            {secretNotes.eyebrow}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-light text-white sm:text-4xl">
            {secretNotes.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300/80">
            {secretNotes.subtitle}
          </p>
        </motion.div>

        <div className="mt-9 space-y-3.5">
          {secretNotes.notes.map((note, idx) => {
            const isOpen = openId === note.id;
            const isRead = readIds.includes(note.id);

            return (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                className={`overflow-hidden rounded-[1.6rem] border backdrop-blur-xl transition-colors ${
                  isOpen
                    ? 'border-warm-gold/45 bg-gradient-to-b from-[#201828]/92 to-[#2E1C24]/92 shadow-[0_18px_45px_rgba(246,196,109,0.14)]'
                    : 'border-white/12 bg-midnight-950/60 hover:border-warm-peach/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggleNote(note.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-warm-gold/85 uppercase">
                        {note.tag}
                      </span>
                      {isRead && !isOpen && (
                        <span className="rounded-full bg-warm-gold/15 px-2 py-0.5 font-mono text-[9px] text-warm-gold">
                          {secretNotes.openedLabel}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-serif text-lg font-normal text-warm-cream">
                      {note.title}
                    </h3>
                    {!isOpen && (
                      <p className="mt-0.5 text-xs text-slate-400">
                        {note.preview}
                      </p>
                    )}
                  </div>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-warm-gold/50 bg-warm-gold/20 text-warm-gold'
                        : 'border-white/10 bg-white/5 text-slate-300'
                    }`}
                  >
                    {isOpen ? (
                      <MailOpen className="h-4 w-4" />
                    ) : (
                      <Mail className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="px-5 pb-5"
                    >
                      <div className="mb-3.5 h-[1px] w-full bg-gradient-to-r from-warm-gold/40 via-warm-peach/30 to-transparent" />
                      <p className="text-sm leading-relaxed text-warm-cream/90">
                        {note.body}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

