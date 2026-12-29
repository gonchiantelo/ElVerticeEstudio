export const STUDIO_CONFIG = {
  brandName: 'ProductionsDuks',
  producerName: 'Patricio "Pato"',
  producerShortName: 'Pato',
  studioTitle: 'Estudio & Producción con Pato',
  producerRole: 'Productor Musical · Ingeniero de Mezcla y Mastering',
  producerBio:
    'Trabajo junto a artistas y proyectos independientes para lograr un sonido claro, moderno y competitivo, tanto produciendo y mezclando desde mi estudio como guiándote paso a paso sobre tus propias canciones.',
  // Configurable via .env.local o directamente aquí cuando tengan el número definitivo / link de agenda de Pato
  whatsappNumber: process.env.NEXT_PUBLIC_STUDIO_WHATSAPP || '',
  calendlyUrl: process.env.NEXT_PUBLIC_STUDIO_CALENDLY_URL || '',
  services: [
    {
      id: 'sesion-1a1',
      badge: 'Aprendizaje aplicado',
      title: 'Sesión 1 a 1 con Pato (Online o en Estudio)',
      summary:
        'Abrimos tu proyecto o maqueta juntos. Entendés qué necesita tu voz, tu beat y tu máster trabajando sobre tu propia música, sin tecnicismos innecesarios.',
      deliverables: [
        '1 hora en vivo revisando tu mezcla o cadena vocal',
        'Ajustes en tiempo real explicados en simple',
        'Hoja de ruta clara para tus próximos temas',
      ],
      ctaLabel: 'Reservar sesión 1 a 1',
    },
    {
      id: 'mezcla-master',
      badge: 'Sonido de estudio',
      title: 'Mezcla & Mastering Profesional',
      summary:
        'Mandás tus pistas grabadas en casa o en otro estudio y Pato se encarga de toda la cadena de mezcla vocal, balance con el beat y mastering listo para Spotify y YouTube.',
      deliverables: [
        'Afinación vocal detallada, limpieza, balance y efectos',
        'Mastering a nivel comercial (-14 a -9 LUFS según género, -1.0 dBTP)',
        'Revisiones incluidas hasta cerrar el sonido final',
      ],
      ctaLabel: 'Cotizar mezcla / máster',
    },
    {
      id: 'grabacion-produccion',
      badge: 'Presencial / Proyecto completo',
      title: 'Sesión de Estudio & Producción',
      summary:
        'Reservá horas en el estudio personal de Pato para grabar voces con cadena profesional, producir un instrumental a medida o desarrollar un single completo.',
      deliverables: [
        'Grabación guiada con dirección vocal en estudio',
        'Producción artística y selección de sonido',
        'Entrega de sesión ordenada lista para mezcla final',
      ],
      ctaLabel: 'Consultar disponibilidad de estudio',
    },
  ],
  stemChecklist: [
    {
      id: 'wav',
      title: 'Archivos en WAV (24-bit, 44.1 o 48 kHz)',
      detail: 'Evitá mandar las voces en MP3 para no perder calidad ni agudos antes de empezar a mezclar.',
    },
    {
      id: 'dry',
      title: 'Voces limpias (sin Reverb ni Delay impresos)',
      detail: 'Si te gusta cómo te quedó un Autotune o efecto creativo, mandá dos pistas: una limpia (Dry) y otra con tu efecto de referencia.',
    },
    {
      id: 'headroom',
      title: 'Sin saturar (nada en rojo al exportar)',
      detail: 'Asegurate de que ninguna pista golpee los 0 dB. Dejar el volumen alrededor de -6 dB le da aire al estudio para trabajar.',
    },
    {
      id: 'sync',
      title: 'Todas las pistas exportadas desde el compás 1 (0:00)',
      detail: 'Así al arrastrarlas en el DAW del estudio quedan todas perfectamente sincronizadas con el beat.',
    },
    {
      id: 'info',
      title: 'Anotar BPM, Tonalidad (Key) y 1 canción de referencia',
      detail: 'Sumar un tema de Spotify/YouTube que te guste cómo suena ayuda a Pato a entender el norte estético al instante.',
    },
  ],
} as const;

export type StudioServiceId = (typeof STUDIO_CONFIG.services)[number]['id'];
