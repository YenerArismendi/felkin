/**
 * src/data/content.js
 * -------------------------------------------------------------------------
 * TODO el contenido personal de nuestro espacio está centralizado aquí.
 * Edita nombres, apodos, fechas, juegos, cuentos y páginas del álbum sin
 * tocar el resto del código.
 *
 * CÓMO AGREGAR FOTOS AL ÁLBUM ANTIGUO:
 * 1. Guarda tu foto en: public/fotos/ (ej: public/fotos/primer-beso.jpg)
 * 2. En `album.moments`, cambia `image: null` por `image: './fotos/primer-beso.jpg'`
 * 3. Ejecuta `npm run build` y haz `git push`.
 */

export const CONTENT = {
  meta: {
    siteTitle: 'Nuestro Rincón',
    herName: 'Tú', // <-- Cambia por su nombre o apodo cariñoso
    myName: 'Yo',  // <-- Cambia por tu nombre
    herHeightCm: 156,
    myHeightCm: 187,
    milestoneDate: '25 · XI · 2026',
    sealText: '1.87 × 1.56 · Desde el 25.11.2026',
    signatureWord: 'Aishiteru',
    soundLabels: {
      on: 'Sonido activo',
      off: 'Silencio',
      tapHint: 'Toca para activar sonido sutil',
    },
    albumShortcutLabel: 'Álbum',
    backToStoryLabel: 'Volver a nuestra historia',
  },

  palette: {
    confettiWarm: ['#F6C46D', '#FFAD85', '#FF7D6B', '#F4729A', '#FFF6EB'],
    confettiClimax: ['#F6C46D', '#FFAD85', '#FF7D6B', '#FDE68A', '#94A3B8', '#FFF6EB'],
  },

  /**
   * PLAYLIST DE FONDO ALEATORIA:
   * Cada vez que se abre la página completa, elige una canción al azar
   * y al terminar pasa a otra sin repetir la anterior.
   */
  playlist: [
    {
      id: 'quisiera-ser',
      title: 'Quisiera Ser · Luis Silva',
      src: './audio/quisiera-ser.mp3',
    },
    {
      id: 'la-nota-mas-linda',
      title: 'La Nota Más Linda',
      src: './audio/la-nota-mas-linda.mp3',
    },
    {
      id: 'cuando-el-agua-hirviendo',
      title: 'Cuando el agua hirviendo',
      src: './audio/cuando-el-agua-hirviendo.mp3',
    },
    {
      id: 'materia-gris',
      title: 'Materia Gris',
      src: './audio/materia-gris.m4a',
    },
  ],

  hero: {
    eyebrow: 'CAPÍTULO 01 · NUESTRO RINCÓN',
    headlineTop: 'Siempre he sido alguien',
    headlineAccent: 'solitario y silencioso.',
    subtitle:
      'Acostumbrado a mi calma, a mi propio ritmo y a estar solo. Hasta que llegaste tú, y sin darme cuenta te volviste la persona que quiero tener siempre a mi lado.',
    tapPrompt: 'Toca aquí para encender nuestra historia',
    sparkReplies: [
      'Con un abrazo o un beso tuyo me reinicias la vida…',
      'Desde el 25 de noviembre todo cambió para bien.',
      'Baja despacio, esto es solo para nosotros dos.',
    ],
    scrollCue: 'Desliza hacia nosotros',
  },

  contrast: {
    eyebrow: 'CAPÍTULO 02 · 1.87 M Y 1.56 M',
    title: 'Treinta y un centímetros de historia',
    subtitle:
      'Yo alto, blanco y reservado; tú bajita, morenita y radiante. En cinta métrica gano yo. En la vida real, me ganas desde el primer segundo.',
    rulerMarks: [190, 180, 170, 160, 150],
    modes: {
      physical: 'Escala real (cm)',
      presence: 'Efecto real (tú)',
    },
    sliderLabelLeft: 'Cinta métrica',
    sliderLabelRight: 'Tu gravedad',
    meLabel: '187 cm · Tu calma',
    herLabel: '156 cm · Mi chispa',
    differenceBadge: '31 cm de diferencia',
    states: [
      {
        maxThreshold: 33,
        badge: 'LA CINTA MÉTRICA',
        caption:
          'Sí, te llevo 31 cm exactos: el tamaño perfecto para abrazarte y que tu cabeza quede justo donde late mi calma.',
      },
      {
        maxThreshold: 70,
        badge: 'EL EFECTO REAL',
        caption:
          'Pero apenas miras hacia arriba con esa sonrisa tuya y tu calidez morenita, la altura deja de importar por completo.',
      },
      {
        maxThreshold: 100,
        badge: 'VEREDICTO DE LOS DOS',
        caption:
          '1.56 m con presencia de diez metros: llenas cada habitación y desnivelas toda mi gravedad a tu favor.',
      },
    ],
  },

  energy: {
    eyebrow: 'CAPÍTULO 03 · TU CHISPA',
    title: 'Advertencia: peligro de sonrisa constante',
    subtitle:
      'Me encanta esa mezcla tan tuya: dulce, cálida, un poquito explosiva cuando te emocionas o te enojas dos segundos, y capaz de encender cualquier día.',
    buttonLabel: 'Presiona con cuidado',
    buttonSublabel: 'Modo explosivo · tuyo',
    bubbleHint: 'O revienta tus chispas',
    counterLabel: 'Chispas nuestras',
    supernovaMessage:
      '¡Alerta máxima! Oficialmente acabas de derretir toda mi seriedad otra vez.',
    phrases: [
      'Tu sonrisa me desarma incluso en mis días más serios y callados.',
      'Ese carácter tuyo un poquito explosivo me encanta más de lo que admito.',
      'Cuando llegas tú, el ambiente cambia de frío a cálido en un segundo.',
      'Nadie hace que 1.56 m se sientan tan inmensos como tú.',
      'Me encanta cómo tu piel morenita brilla todavía más cuando te ríes de verdad.',
      'Contigo hasta no hacer nada se vuelve mi plan favorito de la semana.',
      'Eres mi contradicción favorita: un caos bonito que me da paz.',
      'Incluso cuando haces cara seria dos segundos, te ves demasiado bonita.',
      'Desde aquel 25 de noviembre, tu luz se quedó viviendo en mis días.',
    ],
    bubbles: [
      { id: 'b1', label: 'Tu sonrisa', x: 15, y: 16, size: 70, delay: 0 },
      { id: 'b2', label: 'Chispa', x: 77, y: 12, size: 62, delay: 0.6 },
      { id: 'b3', label: 'Calidez', x: 82, y: 74, size: 70, delay: 1.1 },
      { id: 'b4', label: 'Carácter', x: 13, y: 72, size: 72, delay: 0.3 },
      { id: 'b5', label: '25 Nov', x: 48, y: 8, size: 60, delay: 1.5 },
    ],
  },

  harmony: {
    eyebrow: 'CAPÍTULO 04 · NUESTRO EQUILIBRIO',
    title: 'Cómo encajamos tú y yo',
    subtitle:
      'No nos parecemos en todo, y precisamente por eso funcionamos tan bien juntos.',
    pairs: [
      {
        id: 'silence',
        index: '01',
        calmText: 'Soy una persona muy solitaria, acostumbrada a su silencio…',
        sparkText: '…pero contigo es distinto: quiero que siempre estés a mi lado.',
        note: 'La única compañía que nunca me sobra.',
      },
      {
        id: 'intensity',
        index: '02',
        calmText: 'Cuando el día pesa o todo se acelera demasiado…',
        sparkText: '…basta un abrazo o un beso tuyo para reiniciarme la vida.',
        note: 'Es increíble cómo logras eso en un segundo.',
      },
      {
        id: 'contrast-tone',
        index: '03',
        calmText: 'Piel clara, mirada seria y 1.87 m de serenidad…',
        sparkText: '…junto a tu piel morenita, tu brillo y tus 1.56 m de sol.',
        note: 'Un contraste que parece sacado de un cuento.',
      },
      {
        id: 'kiss-memory',
        index: '04',
        calmText: 'El 25 de noviembre de 2026 entendí algo simple…',
        sparkText: '…que mi paz tiene tu nombre y tu sonrisa.',
        note: 'El inicio oficial de nuestro álbum.',
      },
    ],
  },

  secretNotes: {
    eyebrow: 'CAPÍTULO 05 · PEQUEÑAS ESCENAS NUESTRAS',
    title: 'Cosas que pienso cuando estamos juntos',
    subtitle:
      'Toca cada sobre para abrir una nota escrita solo para ti.',
    openHint: 'Toca para abrir',
    openedLabel: 'Leída ♥',
    notes: [
      {
        id: 'hug',
        tag: 'NOTA 01 · EL REINICIO',
        title: 'Cuando un abrazo o un beso me reinicia la vida',
        preview: 'Lo que logras con esos 31 cm…',
        body:
          'No exagero cuando te digo que es increíble cómo un solo abrazo tuyo —donde cabes entera contra mi pecho— o un beso tuyo simplemente me reinicia la vida. Todo el cansancio y el ruido desaparecen en segundos.',
      },
      {
        id: 'heartbeat',
        tag: 'NOTA 02 · A 100 POR MINUTO',
        title: 'Lo que pasa cada vez que te voy a ver',
        preview: 'Aunque por fuera me vea muy tranquilo…',
        body:
          'Puedo verme serio, callado y en calma, pero la verdad es que cada vez que sé que te voy a ver el corazón se me pone a 100. Me haces sentir una emoción que hace mucho no sentía.',
      },
      {
        id: 'solitude',
        tag: 'NOTA 03 · MI SOLEDAD CONTIGO',
        title: 'Siempre fui muy solitario, hasta ti',
        preview: 'Algo muy honesto que quería decirte…',
        body:
          'Siempre he sido alguien muy solitario y reservado, pero últimamente te has vuelto alguien demasiado especial en mi vida. Me siento tan bien contigo que de verdad quiero que siempre estés a mi lado.',
      },
      {
        id: 'nov25',
        tag: 'NOTA 04 · 25 DE NOVIEMBRE DE 2026',
        title: 'Nuestro primer beso',
        preview: 'La fecha que abrió nuestro álbum…',
        body:
          'Ese instante cambió todo. No fue solo un momento bonito: fue la certeza de lo bien que me siento contigo y de que, sin dudarlo, quiero que seas tú.',
      },
    ],
  },

  deck: {
    eyebrow: 'CAPÍTULO 06 · RAZONES QUE SON SOLO TUYAS',
    title: 'Pequeños detalles que me encantan de ti',
    subtitle: 'Desliza cada tarjeta con el dedo hacia la izquierda o derecha.',
    dragHint: 'Desliza ← o →',
    finishedTitle: 'Y todavía faltan mil razones más…',
    finishedSubtitle:
      'Pero las mejores prefiero decírtelas de frente, mirándote de cerca.',
    resetButton: 'Volver a mezclar nuestras cartas',
    cards: [
      {
        id: 'c1',
        number: '01',
        tag: 'TU SONRISA',
        icon: 'Sun',
        phrase:
          'Cómo sonríes tan natural que me cambias el ánimo sin siquiera darte cuenta.',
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
          'El brillo cálido de tu piel morenita y esa energía que ilumina cualquier sitio.',
        gradient: 'from-[#F6C46D] via-[#D9825B] to-[#A65442]',
        accentText: '#FFF6EB',
        paperTint: '#FFF9EE',
      },
      {
        id: 'c3',
        number: '03',
        tag: 'TU LADO EXPLOSIVO',
        icon: 'Flame',
        phrase:
          'Esa intensidad bonita que hace que nunca exista un minuto aburrido contigo.',
        gradient: 'from-[#FF7D6B] via-[#F25F7B] to-[#C84B78]',
        accentText: '#FFF6EB',
        paperTint: '#FFF4F2',
      },
      {
        id: 'c4',
        number: '04',
        tag: 'TUS 1.56 M',
        icon: 'Heart',
        phrase:
          'Que siendo bajita tengas una presencia capaz de llenar todo mi mundo de 1.87 m.',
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
          'Cuando me miras hacia arriba con esa chispita cómplice que me derrite al instante.',
        gradient: 'from-[#F9B872] via-[#F28482] to-[#B56576]',
        accentText: '#FFF6EB',
        paperTint: '#FFF7EE',
      },
      {
        id: 'c6',
        number: '06',
        tag: 'NOSOTROS DOS',
        icon: 'Compass',
        phrase:
          'Lo bien que se siente ser tu calma mientras tú eres mi alegría favorita.',
        gradient: 'from-[#3B4D7A] via-[#9E6B7B] to-[#F6B472]',
        accentText: '#FFF6EB',
        paperTint: '#F8F5F0',
      },
    ],
  },

  stories: {
    eyebrow: 'CAPÍTULO 07 · NUESTROS CUENTOS',
    title: 'La ruleta de nuestras historias',
    subtitle:
      'Gira la ruleta o elige cualquiera de los cuatro cuentos y ábrelo para leerlo completo con su melodía suave de fondo.',
    spinButton: 'Girar ruleta',
    spinningLabel: 'Girando…',
    readFullButton: 'Leer cuento completo',
    musicHint: 'Con melodía suave al abrir el cuento',
    versionLabel: 'En nuestra versión',
    items: [
      {
        id: 'bella-bestia',
        shortLabel: 'Bella y Bestia',
        wheelShort: 'Bella & Bestia',
        origin: 'CUENTO CLÁSICO · LA ROSA ENCANTADA',
        title: 'La Bella y la Bestia',
        musicTitle: 'Vals del Salón · Caja de música',
        emblem: 'beast-rose',
        quote:
          '“No hacía falta cambiar quiénes eran; solo hacía falta alguien capaz de ver el corazón detrás de la calma seria.”',
        himTrait: 'Él (1.87 m · solitario, alto y reservado por fuera, noble y tranquilo por dentro)',
        herTrait: 'Ella (1.56 m · morenita, cálida, valiente y capaz de ablandar cualquier coraza)',
        summary:
          'Un castillo en silencio, alguien acostumbrado a estar solo… y la llegada de la única persona capaz de volver a encenderlo todo.',
        fullStory: [
          'Había una vez un lugar silencioso, ordenado y enorme donde él vivía acostumbrado a su soledad. Para quienes lo veían desde lejos, parecía demasiado alto, serio y difícil de descifrar: alguien de pocas palabras que guardaba todo detrás de una calma firme.',
          'Durante mucho tiempo pensó que estar solo era simplemente su forma de existir. No le incomodaba el silencio; lo conocía bien. Lo que no imaginaba era que un día llegaría alguien capaz de cambiar por completo el aire de cada habitación sin pedir permiso.',
          'Ella era todo lo contrario a la penumbra del castillo: pequeña en estatura con sus 1.56 m, de piel morenita luminosa, sonrisa imparable y un carácter valiente y un poquito explosivo que no se intimidaba ante nada.',
          'Lo mágico no ocurrió con un hechizo ruidoso, sino en los detalles pequeños: en cómo ella miraba más allá de su seriedad, en cómo su risa llenaba los pasillos callados y en cómo un solo abrazo suyo lograba reiniciarlo todo.',
          'Al final, la historia nunca trató de cambiar quién era él ni de apagar la chispa de ella. Trató de descubrir que, incluso para alguien acostumbrado a la soledad, llega una persona con la que el corazón se pone a 100 y el silencio se vuelve hogar.',
          'Contigo entendí este cuento de verdad: me siento tan bien a tu lado que ya no quiero el castillo en silencio… quiero que seas tú.',
        ],
        footerLine: 'Tu luz convirtiendo mi soledad en hogar.',
      },
      {
        id: 'sol-luna',
        shortLabel: 'Sol y Luna',
        wheelShort: 'Sol y Luna',
        origin: 'LEYENDA DEL ECLIPSE',
        title: 'El Sol y la Luna',
        musicTitle: 'Nocturno del Eclipse · Piano suave',
        emblem: 'eclipse',
        quote:
          '“Dos tonos distintos en el mismo cielo que, al encontrarse, detienen a todo el mundo para mirarlos.”',
        himTrait: 'La Luna · 1.87 m · piel clara, serena, silenciosa y constante',
        herTrait: 'El Sol · 1.56 m · piel morenita, cálida, dorada y radiante',
        summary:
          'La leyenda de cómo la calma clara de la luna y el calor dorado del sol crean el instante más bonito del cielo cuando coinciden.',
        fullStory: [
          'Cuenta una vieja leyenda que, desde el principio del tiempo, la Luna y el Sol caminaban por rutas distintas. La Luna era alta, clara, silenciosa y serena; acostumbrada a observar el mundo con calma desde la noche.',
          'El Sol, en cambio, llevaba en la piel el calor del mediodía: un brillo canela y dorado imposible de ignorar, capaz de entibiar hasta el día más frío apenas aparecía en el horizonte.',
          'Todos aseguraban que eran demasiado distintos para compartir el mismo cielo: uno era pausa y quietud; la otra era energía, chispa y movimiento vivo.',
          'Pero el universo guardaba un secreto para ellos: los eclipses. Esos instantes exactos donde la Luna y el Sol dejan de mirarse desde lejos, se acercan hasta rozarse y hacen que el mundo entero levante la mirada.',
          'En ese abrazo breve el frío se vuelve tibio, el brillo no quema sino que abraza, y los 31 centímetros entre lo alto del cielo nocturno y la calidez solar desaparecen por completo.',
          'Así se siente estar contigo: mi calma blanca y tranquila abrazando tu luz morenita y cálida, exactamente en el lugar donde pertenecemos.',
        ],
        footerLine: 'Mi calma lunar abrazando tu calidez solar.',
      },
      {
        id: 'milo-kida',
        shortLabel: 'Milo & Kida',
        wheelShort: 'Milo & Kida',
        origin: 'AVENTURA · ATLANTIS',
        title: 'Milo y Kida',
        musicTitle: 'Cristal de Atlantis · Arpa celeste',
        emblem: 'crystal',
        quote:
          '“Uno trae la calma y la mente serena; la otra trae la chispa que despierta toda la magia.”',
        himTrait: 'Él · alto, blanco, tranquilo, observador y de pocas palabras',
        herTrait: 'Ella · bajita, morenita, intensa, magnética y con luz propia',
        summary:
          'Dos mundos distintos que encajan desde la primera mirada: serenidad observadora frente a energía magnética y luz viva.',
        fullStory: [
          'Milo venía de un mundo quieto, lleno de libros, pensamientos ordenados y silencios largos. Era alto, claro, tranquilo y acostumbrado a pasar desapercibido mientras observaba todo con cuidado.',
          'Kida pertenecía a otro ritmo: morenita, vibrante, segura, intensa y dueña de una luz propia tan fuerte que parecía conectada con el corazón mismo de su ciudad.',
          'Cuando sus caminos se cruzaron, nadie habría apostado a que dos personalidades tan diferentes encajarían tan rápido. Sin embargo, bastaron unas cuantas miradas para notar que se complementaban sin esfuerzo.',
          'Él la escuchaba con admiración genuina, sin intentar apagar nunca su carácter ni su intensidad; ella lo sacaba de su rutina solitaria, acelerándole el pulso y recordándole lo bonito que es sentir algo real.',
          'Juntos descubrieron que la verdadera magia no estaba escondida en un cristal lejano, sino en esa complicidad exacta entre alguien que da calma y alguien que da vida.',
          'Cada vez que pienso en nosotros dos —mi calma reservada y tu energía arrolladora— siento que tenemos exactamente esa misma química.',
        ],
        footerLine: 'El contraste más bonito que pudo coincidir.',
      },
      {
        id: 'principito-rosa',
        shortLabel: 'La Rosa',
        wheelShort: 'La Rosa',
        origin: 'EL PRINCIPITO · SAINT-EXUPÉRY',
        title: 'El Guardián y su Rosa',
        musicTitle: 'Vals de la Rosa · Caja de música',
        emblem: 'rose',
        quote:
          '“Es el tiempo que pasas con tu rosa lo que la vuelve única en todo el universo.”',
        himTrait: 'Quien escucha con paciencia, cuida en silencio y se queda',
        herTrait: 'Pequeña, orgullosa, un poquito explosiva e irrepetible',
        summary:
          'Una rosa diminuta, auténtica y un poquito explosiva que le enseña a un alma solitaria por qué vale la pena cuidar a alguien.',
        fullStory: [
          'En un planeta pequeño vivía alguien muy acostumbrado a estar solo, mirando atardeceres en silencio. Hasta que una mañana nació una rosa distinta a todo lo que había visto antes.',
          'No era una flor silenciosa ni dócil: era coqueta, orgullosa, un poquito explosiva a ratos y completamente transparente con lo que sentía. Decía lo que pensaba y se notaba a kilómetros cuando algo le emocionaba o le molestaba dos segundos.',
          'Al principio él no siempre entendía sus pequeños impulsos, pero con el tiempo comprendió algo hermoso: que sus cuatro espinas diminutas solo eran su forma tierna de proteger un corazón inmenso.',
          'Un día miró un jardín entero con miles de flores parecidas y se dio cuenta de la verdad más simple del universo: ninguna de ellas tenía su risa, ni su calidez, ni la forma en que un solo instante a su lado le reiniciaba la vida.',
          'Porque lo que hace única a alguien no es que sea perfecta ni callada, sino el cariño real que crece cada vez que eliges quedarte a cuidarla.',
          'Así te volviste para mí: única entre millones, un poquito explosiva y completamente irremplazable.',
        ],
        footerLine: 'Un poquito explosiva, cien por ciento irrepetible.',
      },
    ],
  },

  games: {
    eyebrow: 'CAPÍTULO 08 · ZONA DE JUEGOS PARA LOS DOS',
    title: 'Tres mini-juegos nuestros',
    subtitle:
      'Porque este rincón también es para reírnos juntos desde el teléfono.',
    tabs: [
      { id: 'who', label: '¿Quién es?' },
      { id: 'memory', label: 'Memorama' },
      { id: 'catcher', label: 'Llena el ♥' },
    ],
    whoGame: {
      intro: 'Responde rápido y con total honestidad:',
      himButton: 'Él (1.87 m)',
      herButton: 'Ella (1.56 m)',
      restartLabel: 'Jugar de nuevo',
      finishTitle: 'Nivel de complicidad: 100%',
      finishBody:
        'No importa quién gane cada pregunta: al final siempre ganamos los dos.',
      questions: [
        {
          id: 'q1',
          prompt: '¿Quién se enoja más rápido… pero se le pasa en 2 segundos si lo miran bonito?',
          reactions: {
            her: 'Culpable confirmada 😂 y aun así te ves demasiado tierna.',
            him: '¿Yo?! Si yo soy la pura calma… bueno, a veces un 1% 😅',
          },
        },
        {
          id: 'q2',
          prompt: '¿Quién se queda callado observando al otro con sonrisa boba?',
          reactions: {
            him: 'Totalmente yo. Es imposible no quedarme mirándote.',
            her: 'Aww, me encanta saber que también me espías así ✨',
          },
        },
        {
          id: 'q3',
          prompt: '¿Quién tiene que ponerse de puntitas para robar un beso sorpresa?',
          reactions: {
            her: '1.56 m estratégicos: siempre me inclino feliz para ponértelo fácil ♥',
            him: 'Jajaja jamás, aunque me agacho las veces que haga falta.',
          },
        },
        {
          id: 'q4',
          prompt: '¿Quién ilumina cualquier lugar apenas entra y sonríe?',
          reactions: {
            her: 'Sin discusión alguna: tu energía morenita gana por goleada ☀️',
            him: 'Qué linda… pero ambos sabemos que el brillo aquí eres tú.',
          },
        },
        {
          id: 'q5',
          prompt: '¿Quién recuerda con más cariño ese 25 de noviembre de 2026?',
          reactions: {
            her: 'Empate oficial: ninguno de los dos lo va a olvidar nunca ✨',
            him: 'Empate oficial: lo tengo guardado en la primera página del álbum ♥',
          },
        },
      ],
    },
    memoryGame: {
      title: 'Memorama de nosotros dos',
      idleHint: 'Voltea dos cartas para encontrar cada detalle nuestro y desbloquear un mensaje para ti.',
      pairsLabel: 'Parejas',
      movesLabel: 'Intentos',
      restartLabel: 'Mezclar y jugar otra vez',
      finishBadge: 'COMPLETADO',
      finishTitle: 'Encontraste todas nuestras piezas',
      finishBody:
        'Cada una de estas cartas es una razón real por la que me siento tan bien contigo. Aishiteru.',
      pairs: [
        {
          id: 'height',
          label: '1.87 × 1.56',
          icon: 'Ruler',
          message: '31 cm exactos: hechos a la medida para que tu cabeza descanse justo contra mi pecho.',
        },
        {
          id: 'kiss',
          label: '25 Nov 2026',
          icon: 'Sparkles',
          message: 'Nuestro primer beso: el instante en que empezó oficialmente nuestro álbum y nuestra historia.',
        },
        {
          id: 'bpm',
          label: '100 BPM',
          icon: 'Activity',
          message: 'Así se me pone el corazón cada vez que sé que te voy a ver, aunque por fuera me vea muy tranquilo.',
        },
        {
          id: 'eclipse',
          label: 'Sol & Luna',
          icon: 'Moon',
          message: 'Mi calma blanca y silenciosa junto a tu piel morenita, tu sonrisa y toda tu luz cálida.',
        },
        {
          id: 'reset',
          label: 'Un abrazo',
          icon: 'Sun',
          message: 'Es increíble cómo un solo abrazo o un beso tuyo me reinicia la vida entera en dos segundos.',
        },
        {
          id: 'aishiteru',
          label: 'Aishiteru',
          icon: 'Heart',
          message: 'Siempre fui una persona muy solitaria, pero contigo quiero que siempre estés a mi lado. Quiero que seas tú.',
        },
      ],
    },
    catcherGame: {
      title: 'Llena el corazón azul',
      subtitle:
        'Se abre en pantalla completa. Mueve el soporte inferior para llenar el corazón azul al 100% mientras sube la velocidad. Tienes 2 oportunidades: ¡esquiva las nubes oscuras o perderás!',
      startLabel: 'Jugar en pantalla completa',
      playAgainLabel: 'Jugar por otro vale',
      retryLabel: 'Intentar de nuevo',
      savedButtonLabel: 'Vales ganados',
      controlHint: 'Desliza tu dedo para mover el soporte · Esquiva las nubes',
      winBadge: 'CORAZÓN AZUL AL 100% · PREMIO DESBLOQUEADO',
      loseBadge: 'SIN OPORTUNIDADES',
      loseTitle: '¡Casi lo logras!',
      loseSubtitle:
        'Las nubes te alcanzaron esta vez, pero puedes intentarlo de nuevo y llevarte tu vale.',
      redeemNote: 'Se guardó en tu navegador · toma captura para cobrarlo cuando quieras ♥',
      vouchers: [
        {
          id: 'v1',
          code: 'VALE #01',
          title: 'Un beso largo sin prisa',
          detail: 'Válido en cualquier momento, con repetición obligatoria.',
        },
        {
          id: 'v2',
          code: 'VALE #02',
          title: 'Abrazo donde cabes entera',
          detail: 'Mínimo 30 segundos sin soltarnos, especialidad 1.87 × 1.56.',
        },
        {
          id: 'v3',
          code: 'VALE #03',
          title: 'Foto nueva para nuestro álbum',
          detail: 'Buscamos un lugar bonito y estrenamos una página nueva del álbum.',
        },
        {
          id: 'v4',
          code: 'VALE #04',
          title: 'Tu postre o antojo favorito',
          detail: 'Invito yo y tú eliges todo sin discutir.',
        },
        {
          id: 'v5',
          code: 'VALE #05',
          title: 'Cita sorpresa planeada por mí',
          detail: 'Solo dime el día y prepárate para sonreír.',
        },
        {
          id: 'v6',
          code: 'VALE #06',
          title: 'Tarde de calma y películas',
          detail: 'Cero distracciones, tu elección de peli (¿La Bella y la Bestia?).',
        },
        {
          id: 'v7',
          code: 'VALE #07',
          title: 'Masaje relajante sin afán',
          detail: 'Para quitarte todo el cansancio del día mientras descansamos juntos.',
        },
        {
          id: 'v8',
          code: 'VALE #08',
          title: 'Una nota escrita a mano solo para ti',
          detail: 'Porque una nota ya cambió nuestra historia una vez, y quiero escribirte muchas más.',
        },
      ],
    },
  },

  album: {
    coverEyebrow: 'EDICIÓN ÚNICA · NUESTRA HISTORIA',
    coverTitle: 'Nuestro Álbum',
    coverSubtitle: 'Recuerdos, fechas y lugares que queremos guardar para siempre.',
    coverDate: 'Desde el 25 · XI · 2026',
    openButton: 'Abrir el álbum',
    closeButton: 'Cerrar portada',
    swipeHint: 'Desliza la hoja o usa las flechas',
    emptyPageTitle: 'Hoja reservada para lo que viene',
    emptyPageNote:
      'Este álbum apenas empieza. Con el tiempo iremos pegando aquí nuevas fotos, fechas y lugares nuestros.',
    photoPlaceholderLabel: 'Espacio reservado para nuestra foto',
    photoPlaceholderHint: 'Guarda la foto en public/fotos/ para pegarla aquí',
    /**
     * AGREGA O EDITA LAS HOJAS DEL ÁLBUM AQUÍ:
     * 1. Guarda la foto en public/fotos/ (ej: public/fotos/primer-beso.jpg)
     * 2. Cambia `image: null` por `image: './fotos/primer-beso.jpg'`
     * 3. Cambia `isExample: true` a `false` cuando ya sea un recuerdo real.
     */
    moments: [
      {
        id: 'primer-beso',
        romanPage: 'I',
        isPrimary: true,
        isExample: false,
        stampLabel: 'RECUERDO PRINCIPAL ★',
        date: '25 de noviembre de 2026',
        dateStamp: '25 NOV 2026',
        title: 'Nuestro primer beso',
        location: 'Nuestro lugar especial', // <-- Escribe aquí el lugar exacto
        description:
          'El instante en que los 31 centímetros desaparecieron por completo, el ruido del mundo se apagó y sentí cómo un solo beso tuyo me reiniciaba la vida entera.',
        handwrittenNote: '“Aquí empezó nuestro mejor capítulo.”',
        image: null, // <-- Ej: './fotos/primer-beso.jpg'
        tint: 'from-[#3B1F22] via-[#6D323A] to-[#B86A54]',
      },
      {
        id: 'primera-salida',
        romanPage: 'II',
        isPrimary: true,
        isExample: false,
        stampLabel: 'PRIMERA SALIDA · 3 FOTOS',
        date: '19 de diciembre de 2026',
        dateStamp: '19 DIC 2026',
        title: 'Nuestra primera salida',
        location: 'Una noche inolvidable juntos', // <-- Puedes cambiar por el nombre exacto del lugar
        description:
          'Hermosa noche, ¿no? El hecho de tenerte tan cerca me hace tan feliz como nada en el mundo. La felicidad que siento al lado tuyo nadie me la puede igualar; me río, me siento enamorado… son tantas emociones juntas que no sé cómo explicar todo lo que siento por ti. Te amo.',
        handwrittenNote: '“Hermosa noche, ¿no? Te amo.”',
        image: './fotos/PRIMERA%20SALIDA/primer-salida-1.avif',
        gallery: [
          {
            src: './fotos/PRIMERA%20SALIDA/primer-salida-1.avif',
            caption: 'Hermosa noche, ¿no?',
            tilt: -1.4,
          },
          {
            src: './fotos/PRIMERA%20SALIDA/primer-salida2.avif',
            caption: 'Tenerte tan cerca me reinicia la vida',
            tilt: -2.6,
          },
          {
            src: './fotos/PRIMERA%20SALIDA/primer-salida2-3.avif',
            caption: 'Risas, miradas y mil emociones contigo',
            tilt: 2.4,
          },
        ],
        collageSongTitle: 'Quisiera Ser · Luis Silva',
        collageAudioFile: './audio/quisiera-ser.mp3',
        tint: 'from-[#2A2334] via-[#4D3847] to-[#996B58]',
      },
      {
        id: 'familia-arismendi',
        romanPage: 'III',
        isPrimary: true,
        isExample: false,
        stampLabel: 'FAMILIA · 22 DIC',
        date: '22 de diciembre de 2026',
        dateStamp: '22 DIC 2026',
        title: 'El día que conocí a la familia Arismendi',
        location: 'Cumpleaños de tu mamá · Hogar Arismendi',
        description:
          'Bueno, soy malísima con las palabras jajajaja.\n\nEl 22 de diciembre, el día que conocí a tu familia, estaba tan nerviosa y muerta del miedo que al principio no podía dejar de temblar jajajajaja.\n\nTu familia es hermosa, acogedora y muy unida. Me hicieron sentir parte de una familia, como no me sentía desde hacía muchísimos años. Mis suegros son increíbles y mi cuñado es un parche jajajaja. Me hicieron reír muchísimo y, sobre todo, me hicieron sentir muy feliz.\n\nGracias por tanto cariño, por hacerme sentir tan cómoda y por abrirme las puertas de su hogar. Gracias por acogerme con tanto amor en la familia Arismendi.',
        handwrittenNote: '“Gracias por acogerme con tanto amor.”',
        image: './fotos/CUMPLE%20MADRE%2022%202026/CUMPLE-DE-MI-MADRE.avif',
        gallery: [
          {
            src: './fotos/CUMPLE%20MADRE%2022%202026/CUMPLE-DE-MI-MADRE.avif',
            caption: '22 de diciembre · Familia Arismendi',
            tilt: -1.2,
          },
        ],
        collageSongTitle: 'Cuando el agua hirviendo',
        collageAudioFile: './audio/cuando-el-agua-hirviendo.mp3',
        tint: 'from-[#2A2029] via-[#543440] to-[#A66D5B]',
      },
      {
        id: 'primera-navidad',
        romanPage: 'IV',
        isPrimary: true,
        isExample: false,
        stampLabel: 'NAVIDAD · 5 FOTOS',
        date: '24 de diciembre de 2026',
        dateStamp: '24 DIC 2026',
        title: 'Primera Navidad juntos',
        location: 'Nochebuena contigo', // <-- Puedes cambiar por el lugar exacto si quieres
        description:
          'Primera Navidad juntos. Increíble que todo lo que pensamos que no iba a pasar esté pasando; que cuando pensé que todo lo había perdido, un día se me dio por escribirte una nota para que todo se diera. Amo que estemos en esto y que todo nos esté saliendo muy bien.',
        handwrittenNote: '“Una nota cambió toda nuestra historia.”',
        image: './fotos/24%20DICIEMBRE%202026/PORTADA.avif',
        gallery: [
          {
            src: './fotos/24%20DICIEMBRE%202026/PORTADA.avif',
            caption: 'Primera Navidad juntos',
            tilt: -1.3,
          },
          {
            src: './fotos/24%20DICIEMBRE%202026/24%20DICIEMBRE-1.avif',
            caption: 'La nota que lo empezó todo',
            tilt: -2.4,
          },
          {
            src: './fotos/24%20DICIEMBRE%202026/24%20DICIEMBRE-2.avif',
            caption: 'Lo que creímos imposible está pasando',
            tilt: 2.3,
          },
          {
            src: './fotos/24%20DICIEMBRE%202026/24%20DICIEMBRE-3.avif',
            caption: 'Nochebuena con tu sonrisa',
            tilt: -2.1,
          },
          {
            src: './fotos/24%20DICIEMBRE%202026/24%20DICIEMBRE-4.avif',
            caption: 'Amo que estemos en esto',
            tilt: 2.5,
          },
        ],
        collageSongTitle: 'La Nota Más Linda',
        collageAudioFile: './audio/la-nota-mas-linda.mp3',
        tint: 'from-[#1F2A24] via-[#4A2528] to-[#A66A46]',
      },
      {
        id: 'ano-nuevo-2027',
        romanPage: 'V',
        isPrimary: true,
        isExample: false,
        stampLabel: 'AÑO NUEVO · 6 FOTOS + VIDEO',
        date: '31 de diciembre de 2026',
        dateStamp: '31 DIC 2026',
        title: 'Año nuevo, nueva vida contigo',
        location: 'Recibiendo el 2027 juntos',
        description:
          'Año nuevo, nueva vida. Un año más, pero no es simplemente un año más: es el hecho de que empecé el año con la niña más preciosa que he podido conocer; mi futura novia, futura esposa y futura madre de mis hijos.\n\nEres todo lo que está bien en mi vida. Doy gracias al que tenga que darle gracias —Dios, el universo, las constelaciones o sea lo que te haya puesto en mi vida—; me estás arreglando la vida, me haces más feliz y simplemente quiero que este no sea el último año, quiero que vengan muchísimos más y que en todos pueda verte a los ojos y seguir sintiéndome el hombre más afortunado de este planeta Tierra.',
        handwrittenNote: '“El primero de muchísimos años juntos.”',
        image: './fotos/31%20DICIEMBRE/FOTO%20PRINCIPAL.jpeg',
        gallery: [
          {
            src: './fotos/31%20DICIEMBRE/FOTO%20PRINCIPAL.jpeg',
            caption: 'Empezando el año contigo',
            tilt: -1.2,
          },
          {
            src: './fotos/31%20DICIEMBRE/PRIMERA%20FOTO.jpeg',
            caption: 'La niña más preciosa',
            tilt: -2.4,
          },
          {
            src: './fotos/31%20DICIEMBRE/SEGUNDA%20FOTO.jpeg',
            caption: 'Todo lo que está bien en mi vida',
            tilt: 2.3,
          },
          {
            src: './fotos/31%20DICIEMBRE/TERCER%20FOTO.jpeg',
            caption: 'Gracias al universo por traerte',
            tilt: -2.1,
          },
          {
            src: './fotos/31%20DICIEMBRE/CUARTA%20FOTO.jpeg',
            caption: 'Me haces infinitamente feliz',
            tilt: 2.4,
          },
          {
            src: './fotos/31%20DICIEMBRE/QUINTA%20FOTO.jpeg',
            caption: 'El hombre más afortunado del planeta',
            tilt: -1.8,
          },
        ],
        video: {
          src: './fotos/31%20DICIEMBRE/video-fin-de-ano.mp4',
          poster: './fotos/31%20DICIEMBRE/FOTO%20PRINCIPAL.jpeg',
          caption: 'Video de fin de año · Recibiendo el 2027 juntos',
        },
        collageSongTitle: 'Materia Gris',
        collageAudioFile: './audio/materia-gris.m4a',
        tint: 'from-[#182038] via-[#3A2B4C] to-[#C28D54]',
      },
    ],
  },

  heartbeat: {
    eyebrow: 'CAPÍTULO 09 · SIN FILTROS',
    title: 'Lo que pasa cuando te voy a ver',
    subtitle:
      'Por fuera me veo sereno y callado. Toca el corazón para ver cómo se pone de verdad cuando sé que estás cerca.',
    calmStatus: 'EN MI SILENCIO HABITUAL',
    excitedStatus: 'CADA VEZ QUE TE VOY A VER',
    calmBpm: 62,
    peakBpm: 100,
    buttonCalm: 'Cuando sé que te voy a ver',
    buttonPeak: 'Sentir otro latido',
    resetHint: 'Un abrazo o un beso tuyo me reinicia la vida entera.',
    confessionLead: 'Te digo algo completamente honesto:',
    confessionBody:
      'Siempre he sido una persona muy solitaria, pero últimamente te has vuelto alguien demasiado especial en mi vida. Me siento muy bien contigo, me reinicias el mundo con un abrazo o un beso… y quiero que siempre estés a mi lado.',
    confessionClosing: 'Quiero que seas tú.',
  },

  climax: {
    eyebrow: 'FINAL · LO QUE QUIERO',
    lines: [
      'Soy alguien tranquilo y de pocas palabras,',
      'pero contigo lo tengo completamente claro:',
      'me siento increíble a tu lado… y quiero que seas tú.',
    ],
    question: 'Pregunta honesta antes de abrir nuestro álbum…',
    acceptLabel: 'Sí, me sacaste una sonrisa',
    shyLabels: [
      'Mmm, todavía no',
      '¿Segura segura?',
      'Intenta atraparlo 👀',
      'Sabes que sí sonreíste',
      'Está bien, sí sonreí ✨',
    ],
    confirmedBadge: 'QUIERO QUE SEAS TÚ',
    confirmedTitle: 'Esa sonrisa me reinicia la vida.',
    confirmedBody:
      'Gracias por volverte alguien tan especial para mí y por hacer que mi corazón se ponga a 100 cada vez que te veo. Ahora entra a ver nuestro álbum antiguo.',
    openAlbumCta: 'Abrir Nuestro Álbum Antiguo',
    replayConfettiLabel: 'Más chispas',
    backToTopLabel: 'Volver al inicio',
  },
};
