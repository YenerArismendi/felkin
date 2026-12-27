import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion';
import { CONTENT } from './data/content';
import { useSoundEffects } from './hooks/useSoundEffects';
import { useBackgroundPlaylist } from './hooks/useBackgroundPlaylist';
import { AtmosphereBackdrop } from './components/AtmosphereBackdrop';
import { AlbumShortcut } from './components/AlbumShortcut';
import { MusicBar } from './components/MusicBar';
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
import { WidgetFrameView } from './components/WidgetFrameView';
import { WidgetGuideModal } from './components/WidgetGuideModal';

function getViewFromHash() {
  if (typeof window === 'undefined') return 'story';
  const h = window.location.hash;
  if (h === '#/album' || h === '#album') return 'album';
  if (h === '#/widget' || h === '#widget') return 'widget';
  return 'story';
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const sfx = useSoundEffects();
  const [view, setView] = useState(() => getViewFromHash());
  const [isWidgetGuideOpen, setIsWidgetGuideOpen] = useState(false);

  const bgm = useBackgroundPlaylist(CONTENT.playlist, {
    enabled: view !== 'widget',
    globalMuted: sfx.isMuted,
  });

  // Sincroniza con el botón "Atrás" del celular usando hash (compatible con GitHub Pages)
  useEffect(() => {
    const onHashChange = () => {
      setView(getViewFromHash());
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

  const openWidgetPreview = useCallback(() => {
    if (window.location.hash !== '#/widget') {
      window.location.hash = '#/widget';
    }
    setView('widget');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const closeToStory = useCallback(() => {
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setView('story');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const toggleAlbum = useCallback(() => {
    if (view === 'album') {
      closeToStory();
    } else {
      openAlbum();
    }
  }, [view, openAlbum, closeToStory]);

  // Vista limpia exclusiva para apps de Web Widget en Android (#/widget)
  if (view === 'widget') {
    return (
      <MotionConfig reducedMotion="user">
        <WidgetFrameView onOpenAlbum={openAlbum} />
      </MotionConfig>
    );
  }

  const isAlbumOpen = view === 'album';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full text-slate-100">
        {/* Accesos directos flotantes: Álbum + Guía de Widget */}
        <AlbumShortcut
          sfx={sfx}
          isAlbumOpen={isAlbumOpen}
          onToggleAlbum={toggleAlbum}
          onOpenWidgetGuide={() => setIsWidgetGuideOpen(true)}
        />

        {/* Control discreto de SFX Web Audio API */}
        <SoundToggle
          isMuted={sfx.isMuted}
          isUnlocked={sfx.isUnlocked}
          onToggle={sfx.toggleMute}
        />

        {/* Reproductor flotante discreto de música aleatoria */}
        <MusicBar
          bgm={bgm}
          isMuted={sfx.isMuted}
          isAlbumOpen={isAlbumOpen}
          sfx={sfx}
        />

        {/* Modal paso a paso para agregar el Widget en iPhone y Android */}
        <WidgetGuideModal
          isOpen={isWidgetGuideOpen}
          onClose={() => {
            sfx.playSoftPop(0.92);
            setIsWidgetGuideOpen(false);
          }}
          onPreviewWidget={openWidgetPreview}
          sfx={sfx}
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
              <VintageAlbumView sfx={sfx} bgm={bgm} onBack={closeToStory} />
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
                <StoriesSection sfx={sfx} bgm={bgm} />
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
