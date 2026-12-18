import React from 'react';
import { MotionConfig, useScroll } from 'framer-motion';
import { useSoundEffects } from './hooks/useSoundEffects';
import { AtmosphereBackdrop } from './components/AtmosphereBackdrop';
import { AlbumShortcut } from './components/AlbumShortcut';
import { SoundToggle } from './components/SoundToggle';
import { HeroSection } from './components/HeroSection';
import { ContrastSection } from './components/ContrastSection';
import { EnergySection } from './components/EnergySection';
import { HarmonySection } from './components/HarmonySection';
import { ReasonsDeckSection } from './components/ReasonsDeckSection';
import { StoriesSection } from './components/StoriesSection';
import { AlbumSection } from './components/AlbumSection';
import { ClimaxSection } from './components/ClimaxSection';

export default function App() {
  const { scrollYProgress } = useScroll();
  const sfx = useSoundEffects();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full text-slate-100">
        {/* Fondo dinámico sincronizado con el scroll (60 FPS, opacity + transform) */}
        <AtmosphereBackdrop scrollYProgress={scrollYProgress} />

        {/* Acceso directo flotante al Álbum */}
        <AlbumShortcut sfx={sfx} />

        {/* Control discreto de SFX Web Audio API */}
        <SoundToggle
          isMuted={sfx.isMuted}
          isUnlocked={sfx.isUnlocked}
          onToggle={sfx.toggleMute}
        />

        {/* Narrativa Scrollytelling Mobile-First */}
        <main className="relative z-10 mx-auto w-full">
          <HeroSection sfx={sfx} />
          <ContrastSection sfx={sfx} />
          <EnergySection sfx={sfx} />
          <HarmonySection />
          <ReasonsDeckSection sfx={sfx} />
          <StoriesSection sfx={sfx} />
          <AlbumSection sfx={sfx} />
          <ClimaxSection sfx={sfx} />
        </main>
      </div>
    </MotionConfig>
  );
}
