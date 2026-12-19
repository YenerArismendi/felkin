import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion';
import { useSoundEffects } from './hooks/useSoundEffects';
import { AtmosphereBackdrop } from './components/AtmosphereBackdrop';
import { AlbumShortcut } from './components/AlbumShortcut';
import { SoundToggle } from './components/SoundToggle';
import { HeroSection } from './components/HeroSection';
import { ContrastSection } from './components/ContrastSection';
import { EnergySection } from './components/EnergySection';
import { HarmonySection } from './components/HarmonySection';
import { SecretNotesSection } from './components/SecretNotesSection';
import { ReasonsDeckSection } from './components/ReasonsDeckSection';
import { StoriesSection } from './components/StoriesSection';
import { GamesSection } from './components/GamesSection';
import { HeartbeatSection } from './components/HeartbeatSection';
import { ClimaxSection } from './components/ClimaxSection';
import { VintageAlbumView } from './components/VintageAlbumView';

function isAlbumHash() {
  if (typeof window === 'undefined') return false;
  return window.location.hash === '#/album' || window.location.hash === '#album';
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const sfx = useSoundEffects();
  const [view, setView] = useState(() => (isAlbumHash() ? 'album' : 'story'));

  // Sincroniza con el botón "Atrás" del navegador/celular usando hash (compatible con GitHub Pages)
  useEffect(() => {
    const onHashChange = () => {
      setView(isAlbumHash() ? 'album' : 'story');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openAlbum = useCallback(() => {
    if (window.location.hash !== '#/album') {
      window.location.hash = '#/album';
    }
    setView('album');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const closeAlbum = useCallback(() => {
    if (window.location.hash === '#/album' || window.location.hash === '#album') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setView('story');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const toggleAlbum = useCallback(() => {
    if (view === 'album') {
      closeAlbum();
    } else {
      openAlbum();
    }
  }, [view, openAlbum, closeAlbum]);

  const isAlbumOpen = view === 'album';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full text-slate-100">
        {/* Acceso directo flotante al espacio único del Álbum / volver a la historia */}
        <AlbumShortcut
          sfx={sfx}
          isAlbumOpen={isAlbumOpen}
          onToggleAlbum={toggleAlbum}
        />

        {/* Control discreto de SFX Web Audio API */}
        <SoundToggle
          isMuted={sfx.isMuted}
          isUnlocked={sfx.isUnlocked}
          onToggle={sfx.toggleMute}
        />

        <AnimatePresence mode="wait">
          {isAlbumOpen ? (
            <motion.div
              key="vintage-album-space"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32 }}
            >
              <VintageAlbumView sfx={sfx} onBack={closeAlbum} />
            </motion.div>
          ) : (
            <motion.div
              key="main-story-space"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32 }}
            >
              {/* Fondo dinámico sincronizado con el scroll (60 FPS, opacity + transform) */}
              <AtmosphereBackdrop scrollYProgress={scrollYProgress} />

              {/* Narrativa Scrollytelling Personal de los Dos */}
              <main className="relative z-10 mx-auto w-full">
                <HeroSection sfx={sfx} />
                <ContrastSection sfx={sfx} />
                <EnergySection sfx={sfx} />
                <HarmonySection />
                <SecretNotesSection sfx={sfx} />
                <ReasonsDeckSection sfx={sfx} />
                <StoriesSection sfx={sfx} />
                <GamesSection sfx={sfx} />
                <HeartbeatSection sfx={sfx} />
                <ClimaxSection sfx={sfx} onOpenAlbum={openAlbum} />
              </main>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
