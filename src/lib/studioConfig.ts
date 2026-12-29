export type CapsuleConfig = {
  id: string
  title: string
  description: string
  video_url: string | null
  roadmap_stage: 'Fundamentos' | 'Mezcla' | 'Mastering'
}

export type ProjectShowcaseItem = {
  id: string
  artist: string
  title: string
  role: string
  genreYear: string
  image: string
  spanClass: 'span-7' | 'span-5' | 'span-6'
  isSample?: boolean
  listenUrl?: string
}

export const STUDIO_CONFIG = {
  brandName: 'ProductionsDuks',
  studioSubLabel: 'ESTUDIO PATO',
  producerName: 'Patricio "Pato"',
  producerShortName: 'Pato',
  studioTitle: 'Estudio de Grabación, Mezcla & Mastering',
  producerRole: 'Productor Musical · Ingeniero de Grabación, Mezcla y Mastering',
  producerBio:
    'Un estudio formal pensado para grabar músicos en vivo, desarrollar artistas y cerrar mezclas y masterings con estándar internacional, acompañado de herramientas abiertas para que entiendas cada decisión detrás de tu sonido.',
  whatsappNumber: (import.meta.env.VITE_STUDIO_WHATSAPP as string | undefined) || '',
  calendlyUrl: (import.meta.env.VITE_STUDIO_CALENDLY_URL as string | undefined) || '',
  instagramUrl: (import.meta.env.VITE_STUDIO_INSTAGRAM_URL as string | undefined) || '',
  heroImage: '/media/hero-studio.jpg',

  // Banda de números estilo Wannaclap (editable con las cifras reales del estudio de Pato)
  stats: [
    { num: '+120', label: 'Proyectos & Lanzamientos' },
    { num: '+45', label: 'Músicos & Sesionistas' },
    { num: 'Sala + Control', label: 'Grabación, Mezcla & Máster' },
    { num: '1 a 1', label: 'Dirección directa con Pato' },
  ],

  // Proyectos que pasaron por el estudio (reemplazar imágenes en public/media/ y textos aquí)
  featuredProjects: [
    {
      id: 'proj-1',
      artist: 'Proyecto Muestra · Banda en Vivo',
      title: 'Sesión de Estudio (Full Band)',
      role: 'Grabación Multicanal · Mezcla · Mastering',
      genreYear: 'Live Session · Muestra editable',
      image: '/media/hero-studio.jpg',
      spanClass: 'span-7',
      isSample: true,
    },
    {
      id: 'proj-2',
      artist: 'Artista Invitada · Muestra',
      title: 'Captura Vocal & Producción Acústica',
      role: 'Dirección Vocal · Cadena Analógica · Mezcla',
      genreYear: 'Pop / Canción · Muestra editable',
      image: '/media/session-vocal.jpg',
      spanClass: 'span-5',
      isSample: true,
    },
    {
      id: 'proj-3',
      artist: 'Ciclo de Sesiones · Muestra',
      title: 'Live Session Sala Principal',
      role: 'Grabación en Sala · Video & Audio Mix',
      genreYear: 'Indie / Rock · Muestra editable',
      image: '/media/poster-live-session.svg',
      spanClass: 'span-6',
      isSample: true,
    },
    {
      id: 'proj-4',
      artist: 'Lanzamiento Urbano · Muestra',
      title: 'EP Mezcla Vocal & Mastering Streaming',
      role: 'Producción · Mezcla por Stems · Máster -10 LUFS',
      genreYear: 'Urbano / Trap · Muestra editable',
      image: '/media/poster-mastering-ep.svg',
      spanClass: 'span-6',
      isSample: true,
    },
  ] as ProjectShowcaseItem[],

  // Tira de 4 fotografías retrato 3:4 del estudio y músicos trabajando
  studioStrip: [
    {
      id: 'strip-1',
      kicker: '01 · CAPTURA VOCAL',
      title: 'Cabina & Micrófonos',
      subtitle: 'Acústica controlada y calidez desde la primera toma',
      image: '/media/session-vocal.jpg',
    },
    {
      id: 'strip-2',
      kicker: '02 · LIVE ROOM',
      title: 'Músicos de Sesión',
      subtitle: 'Conexión visual directa entre sala viva y control room',
      image: '/media/studio-live-window.jpg',
    },
    {
      id: 'strip-3',
      kicker: '03 · PROCESO HÍBRIDO',
      title: 'Outboard & Consola',
      subtitle: 'Color analógico sumado a precisión quirúrgica digital',
      image: '/media/studio-analog-rack.jpg',
    },
    {
      id: 'strip-4',
      kicker: '04 · ESCUCHA CRÍTICA',
      title: 'Mezcla & Mastering',
      subtitle: 'Monitoreo calibrado para que traduzca en cualquier sistema',
      image: '/media/studio-right-wing.jpg',
    },
  ],

  // Roster / créditos de proyectos y músicos que pasaron por el estudio (muestra editable)
  rosterCredits: [
    { name: 'Artista / Banda 01', role: 'Álbum Completo · Grabación & Mezcla' },
    { name: 'Proyecto Urbano 02', role: 'Single · Producción Vocal & Máster' },
    { name: 'Ensamble En Vivo 03', role: 'Live Session · Audio Multicanal' },
    { name: 'Cantautor 04', role: 'EP Acústico · Producción Integral' },
    { name: 'Sesionistas del Estudio', role: 'Guitarras, Bajo, Batería & Teclados' },
  ],
  alsoPassedByNote:
    'Espacio reservado para listar más artistas, bandas, productores y músicos sesionistas que grabaron o masterizaron en el estudio de Pato.',

  capsules: [
    {
      id: 'cap-1',
      title: 'Cómo preparar tu sesión antes de poner el primer plugin (Gain Staging)',
      description:
        'Por qué tus canciones saturan al exportar y cómo dejar el beat y la voz con el margen exacto de volumen.',
      video_url: null,
      roadmap_stage: 'Fundamentos',
    },
    {
      id: 'cap-2',
      title: 'Voz al frente sin pelear con el Beat: Compresión y EQ complementario',
      description:
        'El paso a paso para limpiar la opacidad de un cuarto casero y lograr que la letra se entienda de principio a fin.',
      video_url: null,
      roadmap_stage: 'Mezcla',
    },
    {
      id: 'cap-3',
      title: 'Qué pasa realmente en el Canal Máster: Glue, Graves en Mono y Limitador',
      description:
        'Cómo unir la voz con la pista instrumental y llegar a un volumen competitivo en Spotify y YouTube sin romper el sonido.',
      video_url: null,
      roadmap_stage: 'Mastering',
    },
  ] as CapsuleConfig[],

  services: [
    {
      id: 'grabacion-produccion',
      badge: '01 · EN EL ESTUDIO',
      title: 'Grabación & Producción Musical',
      summary:
        'Sesiones presenciales en un estudio formal equipado para grabar voces, instrumentos reales y bandas o convocar músicos sesionistas bajo la dirección de Pato.',
      deliverables: [
        'Sala acústica tratada, monitoreo profesional y línea de micrófonos de estudio',
        'Dirección artística, arreglos y convocatoria de músicos de sesión',
        'Edición fina y entrega lista para mezcla',
      ],
      ctaLabel: 'Consultar fechas de estudio',
      featured: false,
    },
    {
      id: 'mezcla-master',
      badge: '02 · SONIDO COMERCIAL',
      title: 'Mezcla & Mastering Profesional',
      summary:
        'Enviás tus pistas grabadas en cualquier lugar o trabajamos lo grabado en el estudio para llevarlo al estándar sonoro competitivo de Spotify, Apple Music y YouTube.',
      deliverables: [
        'Afinación quirúrgica, balance tonal, espacialidad y carácter analógico/digital',
        'Mastering final optimizado en LUFS y True Peak (-1.0 dBTP)',
        'Instancias de revisión incluidas junto a Pato',
      ],
      ctaLabel: 'Pedir presupuesto',
      featured: true,
    },
    {
      id: 'sesion-1a1',
      badge: '03 · MENTORÍA APLICADA',
      title: 'Sesiones 1 a 1 sobre tu Proyecto',
      summary:
        'Abrimos tu sesión juntos (online o en el control room del estudio). Aprendés qué necesita tu cadena vocal y tu máster trabajando directo sobre tu propia canción.',
      deliverables: [
        'Diagnóstico en vivo de tu mezcla, plugins y ganancia',
        'Explicación clara sin tecnicismos innecesarios',
        'Plantilla y criterios listos para tus próximos lanzamientos',
      ],
      ctaLabel: 'Agendar sesión 1 a 1',
      featured: false,
    },
  ],

  stemChecklist: [
    {
      id: 'wav',
      title: 'Archivos en WAV (24-bit, 44.1 o 48 kHz)',
      detail:
        'Evitá mandar las voces en MP3 para no perder calidad ni agudos antes de empezar a mezclar.',
    },
    {
      id: 'dry',
      title: 'Voces limpias (sin Reverb ni Delay impresos)',
      detail:
        'Si te gusta cómo te quedó un Autotune o efecto creativo, mandá dos pistas: una limpia (Dry) y otra con tu efecto de referencia.',
    },
    {
      id: 'headroom',
      title: 'Sin saturar (nada en rojo al exportar)',
      detail:
        'Asegurate de que ninguna pista golpee los 0 dB. Dejar el volumen alrededor de -6 dB le da aire al estudio para trabajar.',
    },
    {
      id: 'sync',
      title: 'Todas las pistas exportadas desde el compás 1 (0:00)',
      detail:
        'Así al arrastrarlas en el DAW del estudio quedan todas perfectamente sincronizadas con el beat.',
    },
    {
      id: 'info',
      title: 'Anotar BPM, Tonalidad (Key) y 1 canción de referencia',
      detail:
        'Sumar un tema de Spotify/YouTube que te guste cómo suena ayuda a Pato a entender el norte estético al instante.',
    },
  ],
} as const
