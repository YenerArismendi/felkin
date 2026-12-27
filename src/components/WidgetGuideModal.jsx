import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Heart,
  RefreshCw,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { CONTENT } from '../data/content';
import { getAlbumWidgetPhotos } from './WidgetFrameView';

const DEFAULT_PUBLIC_BASE = 'https://yenerarismendi.github.io/felkin/';

function getPublicBaseUrl() {
  if (typeof window === 'undefined') return DEFAULT_PUBLIC_BASE;
  const { origin, pathname } = window.location;
  if (origin.startsWith('http://localhost') || origin.startsWith('http://127.')) {
    return DEFAULT_PUBLIC_BASE;
  }
  const cleanPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return `${origin}${cleanPath}`;
}

function buildScriptableCode(baseUrl) {
  const jsonUrl = `${baseUrl}widget.json`;
  return `// Widget Aishiteru — Fotos aleatorias del álbum
const DATA_URL = "${jsonUrl}";

async function createWidget() {
  const widget = new ListWidget();
  widget.setPadding(12, 14, 12, 14);
  widget.backgroundColor = new Color("#120B09");

  try {
    const req = new Request(DATA_URL + "?t=" + Date.now());
    const data = await req.loadJSON();
    const photos = data.photos || [];
    if (photos.length === 0) throw new Error("Sin fotos");

    const photo = photos[Math.floor(Math.random() * photos.length)];
    widget.url = data.albumUrl || "${baseUrl}#/album";

    try {
      const imgReq = new Request(photo.src);
      widget.backgroundImage = await imgReq.loadImage();
    } catch (e) {}

    const grad = new LinearGradient();
    grad.locations = [0, 0.45, 1];
    grad.colors = [
      new Color("#000000", 0.35),
      new Color("#000000", 0.05),
      new Color("#000000", 0.78)
    ];
    widget.backgroundGradient = grad;

    const dateText = widget.addText(photo.date || "");
    dateText.font = Font.mediumMonospacedSystemFont(10);
    dateText.textColor = new Color("#F5E3C3");

    widget.addSpacer();

    const caption = widget.addText(photo.caption || photo.momentTitle || "Nuestro Álbum");
    caption.font = Font.boldSystemFont(13);
    caption.textColor = Color.white();
    caption.lineLimit = 2;

    widget.addSpacer(2);

    const sign = widget.addText("Aishiteru 💙");
    sign.font = Font.italicSystemFont(11);
    sign.textColor = new Color("#BFDBFE");
  } catch (err) {
    const t = widget.addText("Aishiteru 💙\\nToca para abrir el álbum");
    t.textColor = Color.white();
    t.font = Font.mediumSystemFont(13);
    widget.url = "${baseUrl}#/album";
  }

  widget.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);
  return widget;
}

const w = await createWidget();
if (config.runsInWidget) {
  Script.setWidget(w);
} else {
  await w.presentMedium();
}
Script.complete();`;
}

async function copyTextSafe(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback abajo
    }
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  } catch {
    return false;
  }
}

const STORE_LINKS = {
  iosScriptable: 'https://apps.apple.com/app/scriptable/id1405459188',
  androidAnyWidget: 'https://play.google.com/store/apps/details?id=com.webwidget.app',
  androidSearchFallback: 'https://play.google.com/store/search?q=web%20widget&c=apps',
};

const IOS_STEPS = [
  {
    n: '1',
    title: 'Instala la app gratuita Scriptable',
    desc: 'Es 100% gratis en la App Store y permite mostrar widgets reales con nuestras fotos en el iPhone.',
    action: {
      label: 'Instalar Scriptable (App Store)',
      href: STORE_LINKS.iosScriptable,
    },
  },
  {
    n: '2',
    title: 'Copia el código de abajo con un toque',
    desc: 'Pulsa el botón "Copiar código para iPhone". Ya viene conectado directamente a nuestro álbum para actualizarse solo.',
  },
  {
    n: '3',
    title: 'Crea el script dentro de Scriptable',
    desc: 'Abre Scriptable → toca el botón "+" arriba a la derecha → pega el código → ponle de nombre "Aishiteru" y guarda.',
  },
  {
    n: '4',
    title: 'Agrega el widget a tu pantalla de inicio',
    desc: 'Mantén presionado el fondo del iPhone → pulsa "+" arriba → busca Scriptable → elige tamaño pequeño o mediano → tócalo y selecciona el script "Aishiteru".',
  },
];

const ANDROID_STEPS = [
  {
    n: '1',
    title: 'Instala la app gratuita AnyWidget (Web Widget)',
    desc: 'Te permite fijar nuestra vista de fotos aleatorias directamente en la pantalla de inicio de Android.',
    action: {
      label: 'Instalar AnyWidget (Google Play)',
      href: STORE_LINKS.androidAnyWidget,
      secondaryLabel: 'Ver otras en Play Store',
      secondaryHref: STORE_LINKS.androidSearchFallback,
    },
  },
  {
    n: '2',
    title: 'Copia el enlace especial del Widget',
    desc: 'Toca el botón "Copiar enlace del Widget" de abajo. Ese enlace muestra solo las fotos rotando aleatoriamente sin menús.',
  },
  {
    n: '3',
    title: 'Agrega el widget en tu pantalla de inicio',
    desc: 'Mantén presionado un espacio libre en tu celular → entra a "Widgets" → arrastra "AnyWidget" al tamaño que prefieras.',
  },
  {
    n: '4',
    title: 'Pega el enlace y activa la actualización',
    desc: 'Pega el enlace copiado dentro del widget, activa el refresco automático (ej. cada 30 min) y guarda. ¡Listo!',
  },
];

export function WidgetGuideModal({ isOpen, onClose, onPreviewWidget, sfx }) {
  const photos = useMemo(() => getAlbumWidgetPhotos(), []);
  const [platform, setPlatform] = useState('ios'); // ios | android
  const [previewIdx, setPreviewIdx] = useState(0);
  const [copiedType, setCopiedType] = useState(null); // 'ios' | 'android' | null
  const [showCode, setShowCode] = useState(false);

  const baseUrl = useMemo(() => getPublicBaseUrl(), []);
  const widgetUrl = `${baseUrl}#/widget`;
  const scriptableCode = useMemo(() => buildScriptableCode(baseUrl), [baseUrl]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const shufflePreview = () => {
    if (photos.length <= 1) return;
    sfx.playSoftPop(1.1);
    sfx.vibrate(10);
    setPreviewIdx((prev) => (prev + 1) % photos.length);
  };

  const handleCopy = async (type, text) => {
    const ok = await copyTextSafe(text);
    if (ok) {
      sfx.playSparkle();
      sfx.vibrate([12, 20, 12]);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2600);
    }
  };

  const previewPhoto = photos[previewIdx];

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[95] flex flex-col bg-[#090C16]/97 text-slate-100 backdrop-blur-xl"
        >
          {/* Barra superior */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0D1120]/95 px-4 py-3.5">
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-[#93C5FD]" />
              <span className="font-serif text-base text-warm-cream">
                Widget en tu teléfono
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar guía del widget"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-white/35"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Contenido scrollable */}
          <div className="flex-1 overflow-y-auto px-4 py-6">
            <div className="mx-auto max-w-md pb-10">
              <p className="text-center text-xs leading-relaxed text-slate-300/90">
                Pon un cuadrito en la pantalla de inicio de tu celular donde vayan
                saliendo nuestras fotos del álbum de forma aleatoria. Cada vez que
                subamos fotos nuevas, se actualizará solo.
              </p>

              {/* Vista previa realista del widget */}
              {previewPhoto && (
                <div className="mt-5 flex flex-col items-center">
                  <div className="relative h-44 w-44 overflow-hidden rounded-[1.75rem] border border-white/20 bg-[#120B09] shadow-[0_18px_45px_rgba(0,0,0,0.65)]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={previewPhoto.src}
                        src={previewPhoto.src}
                        alt={previewPhoto.caption}
                        initial={{ opacity: 0, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="h-full w-full object-cover"
                      />
                    </AnimatePresence>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/80" />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-black/45 px-2 py-0.5 font-mono text-[8.5px] text-[#F5E3C3] backdrop-blur-sm">
                      {previewPhoto.date}
                    </span>
                    <div className="absolute inset-x-2.5 bottom-2.5 text-left">
                      <p className="line-clamp-2 font-serif text-xs leading-tight text-white">
                        {previewPhoto.caption}
                      </p>
                      <span className="mt-0.5 inline-flex items-center gap-1 font-serif text-[10px] italic text-[#BFDBFE]">
                        {CONTENT.meta.signatureWord}
                        <Heart className="h-2.5 w-2.5 fill-[#60A5FA] text-[#93C5FD]" />
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={shufflePreview}
                    className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[#93C5FD] hover:text-white"
                  >
                    <RefreshCw className="h-3 w-3" />
                    Probar otra foto ({previewIdx + 1}/{photos.length})
                  </button>
                </div>
              )}

              {/* Selector iPhone vs Android */}
              <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-midnight-950/80 p-1.5">
                {[
                  { id: 'ios', label: 'iPhone (iOS)' },
                  { id: 'android', label: 'Android' },
                ].map((tab) => {
                  const active = platform === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        sfx.playSoftPop(1.06);
                        setPlatform(tab.id);
                      }}
                      className={`relative rounded-xl py-2.5 text-xs font-medium transition-colors ${
                        active ? 'text-midnight-950 font-semibold' : 'text-slate-300'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="widgetPlatformTab"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-warm-gold"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Paso a paso según sistema operativo */}
              <AnimatePresence mode="wait">
                {platform === 'ios' ? (
                  <motion.div
                    key="ios-guide"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="mt-5 space-y-3"
                  >
                    {IOS_STEPS.map((step) => (
                      <div
                        key={step.n}
                        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-midnight-900/75 p-4"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#60A5FA]/20 font-mono text-xs font-bold text-[#93C5FD]">
                          {step.n}
                        </span>
                        <div>
                          <h4 className="text-sm font-semibold text-warm-cream">
                            {step.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-300/85">
                            {step.desc}
                          </p>
                          {step.action && (
                            <a
                              href={step.action.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => sfx.playSoftPop(1.08)}
                              className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#60A5FA]/50 bg-[#60A5FA]/15 px-3.5 py-1.5 text-[11px] font-semibold text-[#DBEAFE] transition-colors hover:bg-[#60A5FA]/25"
                            >
                              <Download className="h-3.5 w-3.5" />
                              {step.action.label}
                              <ExternalLink className="h-3 w-3 opacity-80" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}

                    {/* Botón copiar código Scriptable */}
                    <motion.button
                      type="button"
                      onClick={() => handleCopy('ios', scriptableCode)}
                      whileTap={{ scale: 0.96 }}
                      className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-warm-gold px-5 py-3.5 text-xs font-semibold text-midnight-950 shadow-lg"
                    >
                      {copiedType === 'ios' ? (
                        <>
                          <Check className="h-4 w-4" />
                          ¡Código copiado! Pégalo en Scriptable
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copiar código para iPhone (Scriptable)
                        </>
                      )}
                    </motion.button>

                    {/* Acordeón opcional para ver el código */}
                    <div className="pt-1 text-center">
                      <button
                        type="button"
                        onClick={() => setShowCode((v) => !v)}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 hover:text-[#93C5FD]"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        {showCode ? 'Ocultar código' : 'Ver código completo'}
                      </button>

                      {showCode && (
                        <pre className="mt-2.5 max-h-52 overflow-auto rounded-xl border border-white/10 bg-black/60 p-3 text-left font-mono text-[10px] leading-relaxed text-slate-300">
                          {scriptableCode}
                        </pre>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="android-guide"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="mt-5 space-y-3"
                  >
                    {ANDROID_STEPS.map((step) => (
                      <div
                        key={step.n}
                        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-midnight-900/75 p-4"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-warm-gold/20 font-mono text-xs font-bold text-warm-gold">
                          {step.n}
                        </span>
                        <div>
                          <h4 className="text-sm font-semibold text-warm-cream">
                            {step.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-300/85">
                            {step.desc}
                          </p>
                          {step.action && (
                            <div className="mt-2.5 flex flex-wrap items-center gap-2">
                              <a
                                href={step.action.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => sfx.playSoftPop(1.08)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-warm-gold/50 bg-warm-gold/15 px-3.5 py-1.5 text-[11px] font-semibold text-warm-gold transition-colors hover:bg-warm-gold/25"
                              >
                                <Download className="h-3.5 w-3.5" />
                                {step.action.label}
                                <ExternalLink className="h-3 w-3 opacity-80" />
                              </a>
                              {step.action.secondaryHref && (
                                <a
                                  href={step.action.secondaryHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[11px] text-slate-400 underline underline-offset-4 hover:text-warm-peach"
                                >
                                  {step.action.secondaryLabel}
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    {/* Caja con el enlace exacto */}
                    <div className="rounded-xl border border-white/10 bg-black/45 px-3.5 py-2.5 font-mono text-[11px] text-[#93C5FD] break-all">
                      {widgetUrl}
                    </div>

                    <motion.button
                      type="button"
                      onClick={() => handleCopy('android', widgetUrl)}
                      whileTap={{ scale: 0.96 }}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-warm-gold via-warm-peach to-warm-coral px-5 py-3.5 text-xs font-semibold text-midnight-950 shadow-lg"
                    >
                      {copiedType === 'android' ? (
                        <>
                          <Check className="h-4 w-4" />
                          ¡Enlace copiado! Pégalo en Web Widget
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copiar enlace del Widget (Android)
                        </>
                      )}
                    </motion.button>

                    <button
                      type="button"
                      onClick={() => {
                        sfx.playSoftPop(1.08);
                        onClose();
                        onPreviewWidget();
                      }}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-medium text-slate-200 hover:border-warm-gold/45"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Probar vista limpia del Widget ahora
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tip extra para instalar como app en pantalla de inicio */}
              <div className="mt-6 rounded-2xl border border-[#60A5FA]/20 bg-[#60A5FA]/[0.07] p-4 text-center">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.16em] text-[#93C5FD] uppercase">
                  <Sparkles className="h-3 w-3" />
                  Tip extra
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  También puedes tocar <strong>Compartir → Agregar a inicio</strong> (iPhone) o{' '}
                  <strong>⋮ → Agregar a pantalla principal</strong> (Android) para tener la
                  página como un icono de app.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

