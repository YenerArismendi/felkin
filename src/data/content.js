/**
 * src/data/content.js
 * -------------------------------------------------------------------------
 * Todos los textos, nombres, medidas, cuentos, recuerdos del álbum y colores.
 * Edita este archivo libremente para personalizar cada detalle sin tocar
 * la lógica de los componentes.
 *
 * CÓMO AGREGAR FOTOS AL ÁLBUM MÁS ADELANTE:
 * 1. Guarda tu foto dentro de la carpeta: public/fotos/ (ej: public/fotos/beso.jpg)
 * 2. En `album.moments`, cambia `image: null` por `image: './fotos/beso.jpg'`
 * 3. Ejecuta `npm run build` y haz `git push` para actualizar GitHub Pages.
 */

export const CONTENT = {
  meta: {
    herName: 'Tú', // Puedes cambiarlo por su nombre o apodo
    myName: 'Yo',  // Puedes cambiarlo por tu nombre
    herHeightCm: 156,
    myHeightCm: 187,
    soundLabels: {
      on: 'Sonido activo',
      off: 'Silencio',
      tapHint: 'Toca para activar sonido sutil',
    },
    albumShortcutLabel: 'Álbum',
  },

  palette: {
    confettiWarm: ['#F6C46D', '#FFAD85', '#FF7D6B', '#F4729A', '#FFF6EB'],
    confettiClimax: ['#F6C46D', '#FFAD85', '#FF7D6B', '#FDE68A', '#94A3B8', '#FFF6EB'],
  },

  hero: {
    eyebrow: 'CAPÍTULO 01 · LA CALMA',
    headlineTop: 'Mi mundo suele ser',
    headlineAccent: 'silencioso y sereno.',
    subtitle:
      'Tranquilo, reservado, en orden. Hasta que apareció una chispa imposible de ignorar.',
    tapPrompt: 'Toca esta frase para encender el recorrido',
    sparkReplies: [
      'Ahí está esa luz…',
      'Algo empezó a cambiar por aquí.',
      'Sigue bajando, esto recién comienza.',
    ],
    scrollCue: 'Desliza despacio',
  },

  contrast: {
    eyebrow: 'CAPÍTULO 02 · LAS PROPORCIONES',
    title: '1.87 m frente a 1.56 m',
    subtitle:
      'En papel, la matemática parece obvia. En la vida real, las leyes de la física se rinden contigo.',
    rulerMarks: [190, 180, 170, 160, 150],
    modes: {
      physical: 'Escala real (cm)',
      presence: 'Efecto real (presencia)',
    },
    sliderLabelLeft: 'Cinta métrica',
    sliderLabelRight: 'Tu gravedad',
    meLabel: '187 cm · La calma',
    herLabel: '156 cm · La chispa',
    differenceBadge: '31 cm de diferencia',
    states: [
      {
        maxThreshold: 33,
        badge: 'DATO TÉCNICO',
        caption:
          'Sí, te llevo 31 centímetros. Yo soy el alto tranquilo, blanco como la luna y el que alcanza los estantes de arriba.',
      },
      {
        maxThreshold: 70,
        badge: 'CURVATURA DE GRAVEDAD',
        caption:
          'Pero apenas sonríes, tu calidez morenita y tu energía hacen que la escala pierda todo sentido.',
      },
      {
        maxThreshold: 100,
        badge: 'RESULTADO OFICIAL',
        caption:
          '1.56 m con energía de diez metros: llenas todo el espacio y desnivelas la gravedad a tu favor.',
      },
    ],
  },

  energy: {
    eyebrow: 'CAPÍTULO 03 · TU ENERGÍA',
    title: 'Advertencia: alta luminosidad',
    subtitle:
      'Tienes esa mezcla irresistible entre ternura, sonrisa imparable y un pequeño lado explosivo que hace que todo cobre vida.',
    buttonLabel: 'Presiona con cuidado',
    buttonSublabel: 'Modo explosivo · activar',
    bubbleHint: 'O revienta las chispas flotantes',
    counterLabel: 'Chispas desatadas',
    supernovaMessage:
      '¡Sobrecarga de encanto! Oficialmente ya iluminaste toda la pantalla.',
    phrases: [
      'Tu sonrisa tiene el superpoder de arreglar el día en menos de dos segundos.',
      'Un poquito explosiva, cien por ciento inolvidable.',
      'Contigo hasta un momento cualquiera se siente como plan favorito.',
      'Llegas tú y automáticamente sube la temperatura del lugar.',
      'Esa intensidad tuya es justo lo que hace que nada sea aburrido.',
      'No sé cómo lo haces, pero haces que todo sea más cálido y fácil.',
      '1.56 m de estatura, gigante en presencia y en corazón.',
      'Incluso cuando te enojas dos segundos, te sigues viendo increíble.',
      'Tienes luz propia — y se nota desde el primer instante.',
    ],
    bubbles: [
      { id: 'b1', label: 'Sonrisa', x: 14, y: 16, size: 68, delay: 0 },
      { id: 'b2', label: 'Chispa', x: 76, y: 12, size: 62, delay: 0.6 },
      { id: 'b3', label: 'Calidez', x: 82, y: 74, size: 70, delay: 1.1 },
      { id: 'b4', label: 'Intensidad', x: 12, y: 72, size: 74, delay: 0.3 },
      { id: 'b5', label: 'Magia', x: 48, y: 8, size: 56, delay: 1.5 },
    ],
  },

  harmony: {
    eyebrow: 'CAPÍTULO 04 · EL EQUILIBRIO',
    title: 'Por qué encajamos',
    subtitle:
      'No somos iguales, y justo ahí está lo bonito: donde uno pausa, el otro ilumina.',
    pairs: [
      {
        id: 'silence',
        index: '01',
        calmText: 'Cuando yo guardo silencio…',
        sparkText: '…tú llenas el espacio sin esfuerzo.',
        note: 'El ruido bonito que nunca cansa.',
      },
      {
        id: 'intensity',
        index: '02',
        calmText: 'Cuando el mundo se acelera y todo se vuelve intenso…',
        sparkText: '…aquí tienes un ancla tranquila para respirar.',
        note: 'Tu calma segura en medio del impulso.',
      },
      {
        id: 'contrast-tone',
        index: '03',
        calmText: 'Un contraste que se nota a primera vista: piel clara, calma y 1.87 m…',
        sparkText: '…junto a tu piel morenita, tu calidez y tus 1.56 m llenos de sol.',
        note: 'Como la luna y el atardecer en el mismo cielo.',
      },
      {
        id: 'fusion',
        index: '04',
        calmText: 'La serenidad del cielo nocturno…',
        sparkText: '…y la calidez de una luz que nunca se apaga.',
        note: 'Dos ritmos distintos en la misma melodía.',
      },
    ],
  },

  deck: {
    eyebrow: 'CAPÍTULO 05 · PEQUEÑAS RAZONES',
    title: 'Detalles que me encantan de ti',
    subtitle: 'Desliza cada carta hacia la izquierda o derecha.',
    dragHint: 'Arrastra la carta ← o →',
    finishedTitle: 'Y eso es solo el comienzo…',
    finishedSubtitle:
      'Quedan mil detalles más que prefiero seguir descubriendo contigo.',
    resetButton: 'Volver a mezclar el mazo',
    cards: [
      {
        id: 'c1',
        number: '01',
        tag: 'TU SONRISA',
        icon: 'Sun',
        phrase:
          'La forma en que sonríes tan natural que contagias buen humor sin siquiera intentarlo.',
        gradient: 'from-[#FF9A76] via-[#FF7D6B] to-[#F4729A]',
        accentText: '#FFF6EB',
        paperTint: '#FFF8F0',
      },
      {
        id: 'c2',
        number: '02',
        tag: 'TU CALIDEZ',
        icon: 'Sparkles',
        phrase:
          'Cómo conviertes cualquier conversación sencilla en el mejor rato del día.',
        gradient: 'from-[#F6C46D] via-[#FFAD85] to-[#FF8A65]',
        accentText: '#2A1812',
        paperTint: '#FFF9EE',
      },
      {
        id: 'c3',
        number: '03',
        tag: 'TU LADO EXPLOSIVO',
        icon: 'Flame',
        phrase:
          'Esa chispa intensa y auténtica que te hace sentir todo con el corazón completo.',
        gradient: 'from-[#FF7D6B] via-[#F25F7B] to-[#C84B78]',
        accentText: '#FFF6EB',
        paperTint: '#FFF4F2',
      },
      {
        id: 'c4',
        number: '04',
        tag: 'TU PRESENCIA',
        icon: 'Heart',
        phrase:
          'Que con 1.56 m logres hacerte notar más que nadie en cualquier lugar al que llegues.',
        gradient: 'from-[#F7A8B8] via-[#FF9980] to-[#F6C46D]',
        accentText: '#2A1812',
        paperTint: '#FFF6F4',
      },
      {
        id: 'c5',
        number: '05',
        tag: 'TU MIRADA',
        icon: 'Star',
        phrase:
          'Ese brillo en tus ojos cuando hablas de algo que te emociona de verdad.',
        gradient: 'from-[#F9B872] via-[#F28482] to-[#B56576]',
        accentText: '#FFF6EB',
        paperTint: '#FFF7EE',
      },
      {
        id: 'c6',
        number: '06',
        tag: 'NUESTRO CONTRASTE',
        icon: 'Compass',
        phrase:
          'Lo bien que se siente ser tu calma mientras tú eres mi dosis favorita de alegría.',
        gradient: 'from-[#3B4D7A] via-[#9E6B7B] to-[#F6B472]',
        accentText: '#FFF6EB',
        paperTint: '#F8F5F0',
      },
    ],
  },

  stories: {
    eyebrow: 'CAPÍTULO 06 · NUESTROS CUENTOS',
    title: 'Historias que nos recuerdan a nosotros',
    subtitle:
      'Como en los mejores cuentos, la magia aparece cuando dos mundos que parecen opuestos se encuentran.',
    tapHint: 'Toca cada cuento para leerlo',
    items: [
      {
        id: 'sol-luna',
        shortLabel: 'Sol y Luna',
        origin: 'LEYENDA CLÁSICA',
        title: 'El Sol y la Luna',
        emblem: 'eclipse',
        himTrait: 'Luna · 1.87 m · claro y sereno',
        herTrait: 'Sol · 1.56 m · piel canela y radiante',
        excerpt:
          'Cuentan que la Luna —alta, blanca y silenciosa— y el Sol —cálido, dorado y de brillo imposible de apagar— parecían hechos para horarios distintos. Pero cuando coinciden en el mismo instante, crean el eclipse más bonito del cielo.',
        footerLine: 'Tu luz morenita y cálida frente a mi calma nocturna.',
      },
      {
        id: 'milo-kida',
        shortLabel: 'Milo & Kida',
        origin: 'CUENTO DE AVENTURA · ATLANTIS',
        title: 'Milo y Kida',
        emblem: 'crystal',
        himTrait: 'Alto, blanco, reservado y observador',
        herTrait: 'Morenita, magnética, intensa y luminosa',
        excerpt:
          'Uno viene de un mundo tranquilo, serio y lleno de calma; la otra tiene la energía viva, la piel bañada de sol y una chispa capaz de despertar una ciudad entera. Nadie imaginaba un dúo mejor.',
        footerLine: 'Diferentes por fuera, exactamente compatibles por dentro.',
      },
      {
        id: 'principito-rosa',
        shortLabel: 'La Rosa',
        origin: 'EL PRINCIPITO',
        title: 'El Guardián y su Rosa',
        emblem: 'rose',
        himTrait: 'Paciencia, calma y cuidado constante',
        herTrait: 'Pequeña, orgullosa, única y chispeante',
        excerpt:
          'En el cuento, la rosa era pequeña, coqueta y un poquito explosiva, pero bastaba escucharla para entender por qué era distinta a todas las demás del universo. Y quien la cuida con serenidad descubre que vale cada segundo.',
        footerLine: 'Lo que te hace intensa también te hace irrepetible.',
      },
    ],
  },

  album: {
    eyebrow: 'CAPÍTULO 07 · NUESTRO ÁLBUM',
    title: 'Momentos que guardaremos aquí',
    subtitle:
      'Un pequeño diario vivo que empieza hoy e irá sumando nuestras fotos, lugares y fechas más importantes con el tiempo.',
    photoPlaceholderLabel: 'Espacio reservado para nuestra foto',
    photoPlaceholderHint: 'Próximamente aquí irá este recuerdo',
    upcomingCard: {
      badge: 'PRÓXIMO RECUERDO',
      title: 'Espacio para lo que viene…',
      description:
        'Cada aventura, cada risa y cada lugar especial tendrá su propia página en este álbum.',
      location: 'Por descubrir juntos',
      tapMessage: 'Quedan muchísimas fotos bonitas por tomarnos todavía ✨',
    },
    /**
     * AGREGA NUEVOS MOMENTOS AQUÍ:
     * Copia un objeto y cambia `id`, `date`, `dateStamp`, `title`, `location`,
     * `description` e `image` (ej: './fotos/primer-beso.jpg').
     */
    moments: [
      {
        id: 'primer-beso',
        chapter: 'RECUERDO 01',
        date: '25 de noviembre de 2026',
        dateStamp: '25 · 11 · 2026',
        title: 'Nuestro primer beso',
        location: 'Nuestro lugar especial', // <-- Edita aquí el lugar exacto donde estuvieron
        description:
          'El instante en que los 31 centímetros de diferencia desaparecieron por completo y empezó oficialmente nuestra historia favorita.',
        image: null, // <-- Cuando tengas la foto: ponla en public/fotos/primer-beso.jpg y cambia esto a './fotos/primer-beso.jpg'
        accentGradient: 'from-[#2A1B2E] via-[#59293A] to-[#C86D5C]',
      },
    ],
  },

  climax: {
    eyebrow: 'FINAL · UN PEQUEÑO RECORDATORIO',
    lines: [
      'Este rincón apenas comienza,',
      'pero quería decirte algo sencillo desde ya:',
      'me encanta la luz que traes a mis días.',
    ],
    question: 'Pregunta honesta antes de cerrar…',
    acceptLabel: 'Sí, me sacaste una sonrisa',
    shyLabels: [
      'Mmm, todavía no',
      '¿Segura segura?',
      'Intenta atraparlo 👀',
      'Sabes que sí sonreíste',
      'Está bien, sí sonreí ✨',
    ],
    confirmedBadge: 'MISIÓN CUMPLIDA',
    confirmedTitle: 'Esa sonrisa vale todo.',
    confirmedBody:
      'Gracias por ser esa energía bonita que ilumina mi calma. Cuando quieras volver a leerlo —o ver crecer nuestro álbum—, este rincón sigue siendo tuyo.',
    replayConfettiLabel: 'Más chispas',
    backToTopLabel: 'Volver al inicio',
  },
};
