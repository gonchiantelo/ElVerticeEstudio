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
  brandName: 'El Vértice Estudio',
  studioSubLabel: 'BUENOS AIRES · DESDE 2018',
  logoImage: '/media/vertice-logo.jpg',
  producerName: 'Patricio Nahuel Alanis',
  producerShortName: 'Pato',
  producerTitle: 'Productor Principal & Fundador',
  producersTeam: [
    {
      name: 'Patricio Nahuel Alanis',
      alias: 'Pato',
      role: 'Productor Principal & Fundador',
      bio: 'Fundador de El Vértice Estudio (2018). Dirección musical, grabación de instrumentos reales, producción de beats, mezcla y mastering.',
    },
  ],
  studioTitle: 'Estudio de Grabación, Producción, Mezcla & Mastering',
  producerRole: 'Productor Principal & Fundador · Ingeniero de Grabación, Mezcla y Mastering',
  producerBio:
    'Estudio de grabación y producción musical en Buenos Aires desde 2018, fundado por Patricio Nahuel Alanis (Pato). Más de 10 álbumes editados combinando instrumentos reales, beats, mezcla y mastering con estándar internacional.',
  whatsappNumber: (import.meta.env.VITE_STUDIO_WHATSAPP as string | undefined) || '5491134891446',
  whatsappDisplay: '+54 9 11 3489-1446',
  calendlyUrl: (import.meta.env.VITE_STUDIO_CALENDLY_URL as string | undefined) || '',
  instagramUrl:
    (import.meta.env.VITE_STUDIO_INSTAGRAM_URL as string | undefined) ||
    'https://www.instagram.com/elvertice.estudio/',
  instagramHandle: '@elvertice.estudio',
  heroImage: '/media/hero-studio.jpg',

  // Cifras reales de El Vértice Estudio (Instagram oficial)
  stats: [
    { num: 'Desde 2018', label: 'Buenos Aires, Argentina' },
    { num: '+10 Álbumes', label: 'Discos, EPs & Singles editados' },
    { num: 'Reales + Beats', label: 'Instrumentos en sala & producción urbana' },
    { num: '1 a 1', label: 'Dirección directa en estudio' },
  ],

  // Trabajos reales de @elvertice.estudio
  featuredProjects: [
    {
      id: 'proj-sorcero-word',
      artist: 'Sorcero Rap',
      title: 'W.O.R.D. (EP / Álbum · 6 Tracks)',
      role: 'Grabación · Mezcla · Mastering',
      genreYear: 'Hip-Hop / Rap · @elvertice.estudio',
      image: '/media/proj-sorcero-word.jpg',
      spanClass: 'span-7',
    },
    {
      id: 'proj-restos-ciego',
      artist: 'Restos Click',
      title: 'CIEGO',
      role: 'Mezcla & Mastering',
      genreYear: 'Hip-Hop / Underground · Prod. Price & Restos Click',
      image: '/media/proj-restos-ciego.jpg',
      spanClass: 'span-5',
    },
    {
      id: 'proj-sorcero-price-ftrs',
      artist: 'Sorcero x Price',
      title: 'F.T.R.S.',
      role: 'Grabación · Mezcla · Mastering',
      genreYear: 'Rap / Boom Bap · @elvertice.estudio',
      image: '/media/proj-sorcero-price-ftrs.jpg',
      spanClass: 'span-6',
    },
    {
      id: 'proj-amantes-tearz',
      artist: 'Los Amantes Records',
      title: 'Necochea Finest — Tearz',
      role: 'Mastering',
      genreYear: 'Hip-Hop / Colectivo · @elvertice.estudio',
      image: '/media/proj-amantes-tearz.jpg',
      spanClass: 'span-6',
    },
    {
      id: 'proj-pielago',
      artist: 'Piélago',
      title: 'PIÉLAGO',
      role: 'Grabación · Producción · Mezcla',
      genreYear: 'Álbum / Canción · @elvertice.estudio',
      image: '/media/proj-pielago.png',
      spanClass: 'span-6',
    },
    {
      id: 'proj-goking5',
      artist: 'Goking 5',
      title: 'Próximo Lanzamiento',
      role: 'Artista del Estudio · Producción & Voces',
      genreYear: 'Próximamente · El Vértice Estudio',
      image: '/media/artist-goking5.jpg',
      spanClass: 'span-6',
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
      title: 'Instrumentos Reales',
      subtitle: 'Baterías, guitarras, bajos y teclados grabados en sala viva',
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

  // Roster / créditos reales de artistas y proyectos del estudio
  rosterCredits: [
    { name: 'Goking 5', role: 'Artista · Próximo Lanzamiento' },
    { name: 'Sorcero', role: 'W.O.R.D. & F.T.R.S. · Grabación, Mix & Máster' },
    { name: 'Restos Click', role: 'CIEGO · Mix & Máster' },
    { name: 'Los Amantes Records', role: 'Necochea Finest (Tearz) · Máster' },
    { name: 'Piélago', role: 'PIÉLAGO · Producción & Estudio' },
  ],
  alsoPassedByNote:
    'También pasaron por El Vértice Estudio: Price, Siva ("Silbando Bajito"), EFK Elefunkys, Juani Asick ("Otro Plan"), C Art Media x AllSantoz, Giglio y más músicos de la escena.',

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
        'Sesiones presenciales en El Vértice Estudio (Buenos Aires) equipadas para grabar voces, instrumentos reales y bandas o producir beats a medida.',
      deliverables: [
        'Sala acústica tratada, monitoreo profesional y línea de micrófonos de estudio',
        'Dirección artística, arreglos, instrumentos reales y beats',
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
        'Instancias de revisión incluidas junto al estudio',
      ],
      ctaLabel: 'Pedir presupuesto',
      featured: true,
    },
    {
      id: 'sesion-1a1',
      badge: '03 · MENTORÍA APLICADA',
      title: 'Sesiones 1 a 1 sobre tu Proyecto',
      summary:
        'Abrimos tu sesión juntos (online o en el control room de El Vértice). Aprendés qué necesita tu cadena vocal y tu máster trabajando directo sobre tu propia canción.',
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
        'Sumar un tema de Spotify/YouTube que te guste cómo suena ayuda al estudio a entender el norte estético al instante.',
    },
  ],
} as const
