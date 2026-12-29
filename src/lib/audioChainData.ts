export type GenreId = 'general' | 'pop' | 'trap' | 'reggaeton' | 'salsa'
export type ChannelId = 'vocal' | 'beat' | 'master'

export type VisualSpec =
  | {
      kind: 'eq'
      // Bandas para dibujar curva limpia: freq (20..20000), gainDb (-9..+6), type
      bandsByGenre: Record<
        GenreId,
        Array<{ freq: number; gain: number; type: 'lowcut' | 'bell' | 'highshelf' | 'lowshelf'; label?: string }>
      >
    }
  | {
      kind: 'compressor'
      byGenre: Record<GenreId, { threshold: number; ratio: number; reductionLabel: string }>
    }
  | {
      kind: 'pitch'
      byGenre: Record<GenreId, { snap: number; speedLabel: string }>
    }
  | {
      kind: 'gate'
    }
  | {
      kind: 'space'
      byGenre: Record<GenreId, { decaySec: number; roomLabel: string }>
    }
  | {
      kind: 'stereo'
      byGenre: Record<GenreId, { widthPct: number; monoBelowHz: number }>
    }
  | {
      kind: 'limiter'
      byGenre: Record<GenreId, { targetLufs: number; ceilingLabel: string }>
    }

export type TechParam = {
  name: string
  values: Record<GenreId, string>
  why: string
}

export type ChainStep = {
  id: string
  channel: ChannelId
  orderLabel: string
  simpleTitle: string
  toolCategory: string
  humanSummary: string
  ifMissing: string
  ifTooMuch: string
  visual: VisualSpec
  freePlugins: string
  studioPlugins: string
  params: TechParam[]
}

export type DiagnosticItem = {
  id: string
  symptom: string
  everydayDescription: string
  quickFix: string
  targetChannel: ChannelId
  targetStepId: string
  targetStepLabel: string
}

export type GlossaryTerm = {
  term: string
  plainMeaning: string
  example: string
}

export const GENRES: Array<{ id: GenreId; label: string; hint: string }> = [
  { id: 'general', label: 'General', hint: 'Punto de partida equilibrado para cualquier canción' },
  { id: 'pop', label: 'Pop', hint: 'Voz brillante al frente, afinación pulida y espacio amplio' },
  { id: 'trap', label: 'Trap', hint: '808 profundo intocable, voz firme y afinación con carácter' },
  { id: 'reggaeton', label: 'Reggaetón', hint: 'Dembow con golpe, voz presente y mezcla potente' },
  { id: 'salsa', label: 'Salsa / Acústico', hint: 'Sonido natural, dinámico y sin aplastar la interpretación' },
]

export const CHANNELS: Array<{
  id: ChannelId
  label: string
  shortTitle: string
  accentVar: string
  intro: string
}> = [
  {
    id: 'master',
    label: '1. El Máster (Visión final)',
    shortTitle: 'Canal Máster',
    accentVar: 'var(--master)',
    intro:
      'El Máster es el embudo final por donde pasa toda tu canción (voz + instrumental juntos). Su trabajo no es arreglar errores graves, sino unir todo como un disco real y llevarlo al volumen de Spotify y YouTube sin distorsionar.',
  },
  {
    id: 'vocal',
    label: '2. Cadena de Voz',
    shortTitle: 'Canal Vocal',
    accentVar: 'var(--vocal)',
    intro:
      'El orden importa: cada herramienta recibe el sonido que dejó la anterior. Primero afinamos y limpiamos defectos, después emparejamos el volumen y recién al final damos brillo y ambiente.',
  },
  {
    id: 'beat',
    label: '3. El Beat / Pista',
    shortTitle: 'Canal Beat',
    accentVar: 'var(--beat)',
    intro:
      'Si trabajás con un beat descargado o ya mezclado, menos es más: solo necesitamos bajarle un poco el volumen general para que no sature y abrirle un pequeño espacio a la voz.',
  },
]

export const CHAIN_STEPS: ChainStep[] = [
  // ═══════════════ CANAL MÁSTER ═══════════════
  {
    id: 'master-eq',
    channel: 'master',
    orderLabel: 'Paso 1 del Máster',
    simpleTitle: 'Balance y Limpieza Final',
    toolCategory: 'Ecualizador de Máster (EQ)',
    humanSummary:
      'Funciona como el control de graves y agudos de toda la canción terminada, pero con bisturí: quita vibraciones sub-graves invisibles que roban energía y suma apenas una pizca de aire arriba si a la mezcla le falta brillo.',
    ifMissing: 'Los sub-graves descontrolados se comen la potencia de la canción antes de llegar al volumen final.',
    ifTooMuch: 'En el Máster, mover más de 2 dB cambia todo el carácter del tema: puede quedar filoso o hueco.',
    visual: {
      kind: 'eq',
      bandsByGenre: {
        general: [
          { freq: 28, gain: -9, type: 'lowcut', label: 'Limpieza sub' },
          { freq: 12000, gain: 1, type: 'highshelf', label: 'Aire sutil' },
        ],
        pop: [
          { freq: 28, gain: -9, type: 'lowcut', label: 'Limpieza sub' },
          { freq: 12000, gain: 1.5, type: 'highshelf', label: 'Brillo Pop' },
        ],
        trap: [
          { freq: 22, gain: -9, type: 'lowcut', label: 'Sub 22Hz' },
          { freq: 70, gain: 1.2, type: 'lowshelf', label: 'Peso 808' },
          { freq: 14000, gain: 1, type: 'highshelf', label: 'Aire' },
        ],
        reggaeton: [
          { freq: 25, gain: -9, type: 'lowcut', label: 'Sub 25Hz' },
          { freq: 80, gain: 1, type: 'lowshelf', label: 'Golpe' },
          { freq: 11000, gain: 1, type: 'highshelf', label: 'Aire' },
        ],
        salsa: [
          { freq: 28, gain: -9, type: 'lowcut', label: 'Limpieza' },
          { freq: 12000, gain: 0.6, type: 'highshelf', label: 'Natural' },
        ],
      },
    },
    freePlugins: 'EQ nativo de tu DAW (Channel EQ, Parametric EQ 2, EQ Eight) · TDR Nova (gratis)',
    studioPlugins: 'FabFilter Pro-Q 3 (modo Linear Phase / Mid-Side) · Pultec EQP-1A',
    params: [
      {
        name: 'Corte de sub-graves (Low Cut)',
        values: {
          general: '25–30 Hz',
          pop: '28 Hz',
          trap: '20–22 Hz (cuidar el 808)',
          reggaeton: '25 Hz',
          salsa: '28 Hz',
        },
        why: 'Elimina energía inaudible que satura parlantes sin aportar peso real.',
      },
      {
        name: 'Toque de agudos (High Shelf)',
        values: {
          general: '+1 dB desde 12 kHz',
          pop: '+1.5 dB desde 12 kHz',
          trap: '+1 dB desde 14 kHz',
          reggaeton: '+1 dB desde 10–12 kHz',
          salsa: '+0.5 dB desde 12 kHz',
        },
        why: 'Abre la mezcla arriba con movimientos mínimos (máximo 1 a 1.5 dB).',
      },
    ],
  },
  {
    id: 'master-glue',
    channel: 'master',
    orderLabel: 'Paso 2 del Máster',
    simpleTitle: 'Pegamento Musical ("Glue")',
    toolCategory: 'Compresor de Bus (Glue Compressor)',
    humanSummary:
      'Cuando grabás tu voz sobre una pista, muchas veces suena como "karaoke": la voz por un lado y la música por otro. Este compresor abraza muy suavemente a ambos a la vez para que respiren juntos como una sola canción.',
    ifMissing: 'La voz puede sentirse despegada o flotando encima del instrumental en lugar de vivir adentro del tema.',
    ifTooMuch: 'La canción empieza a "bombear" (el volumen baja y sube cada vez que pega el bombo) y pierde impacto.',
    visual: {
      kind: 'compressor',
      byGenre: {
        general: { threshold: -10, ratio: 2, reductionLabel: 'Apenas -1 a -2 dB' },
        pop: { threshold: -10, ratio: 2, reductionLabel: 'Suave: -1.5 dB' },
        trap: { threshold: -8, ratio: 4, reductionLabel: 'Firme: -2 dB' },
        reggaeton: { threshold: -9, ratio: 4, reductionLabel: 'Punch: -2 dB' },
        salsa: { threshold: -11, ratio: 2, reductionLabel: 'Muy sutil: -1 dB' },
      },
    },
    freePlugins: 'Glue Compressor (Ableton) · Compressor VCA (Logic) · TDR Kotelnikov (gratis)',
    studioPlugins: 'SSL G-Master Buss Compressor · FabFilter Pro-C 2 (modo Bus) · Shadow Hills',
    params: [
      {
        name: 'Reducción objetivo (GR)',
        values: {
          general: '-1 a -2 dB máximo',
          pop: '-1.5 a -2 dB',
          trap: '-1.5 a -2.5 dB',
          reggaeton: '-2 dB',
          salsa: '-1 dB máximo',
        },
        why: 'La aguja apenas tiene que moverse; buscamos cohesión, no aplastar.',
      },
      {
        name: 'Ratio y Ataque (Attack)',
        values: {
          general: 'Ratio 2:1 · Attack 30–40 ms',
          pop: 'Ratio 2:1 · Attack 30 ms',
          trap: 'Ratio 4:1 · Attack 20–30 ms',
          reggaeton: 'Ratio 4:1 · Attack 25 ms',
          salsa: 'Ratio 2:1 · Attack 50 ms',
        },
        why: 'Un ataque lento (30 ms) deja pasar el golpe inicial del bombo antes de comprimir.',
      },
    ],
  },
  {
    id: 'master-stereo',
    channel: 'master',
    orderLabel: 'Paso 3 del Máster',
    simpleTitle: 'Ordenar el Espacio (Graves al Centro)',
    toolCategory: 'Imagen Estéreo (Mid / Side)',
    humanSummary:
      'Organiza qué sonidos van bien firmes en el centro y cuáles abren hacia los auriculares izquierdo y derecho. Regla clave: los bajos siempre van al centro (Mono) para que no desaparezcan al escuchar en un celular.',
    ifMissing: 'Tu tema puede sonar gigante en auriculares pero quedarse flaco y sin bajos en el parlante del teléfono.',
    ifTooMuch: 'Abrir demasiado el estéreo genera sensación de mareo y hace que instrumentos desaparezcan en parlantes mono.',
    visual: {
      kind: 'stereo',
      byGenre: {
        general: { widthPct: 65, monoBelowHz: 120 },
        pop: { widthPct: 78, monoBelowHz: 120 },
        trap: { widthPct: 82, monoBelowHz: 130 },
        reggaeton: { widthPct: 72, monoBelowHz: 120 },
        salsa: { widthPct: 55, monoBelowHz: 100 },
      },
    },
    freePlugins: 'Ozone Imager (gratis) · Direction Mixer (Logic) · Utility Bass Mono (Ableton)',
    studioPlugins: 'iZotope Ozone Imager · FabFilter Pro-Q 3 (corte Side < 120 Hz)',
    params: [
      {
        name: 'Graves en Mono',
        values: {
          general: 'Todo debajo de 120 Hz en Mono',
          pop: 'Mono debajo de 120 Hz',
          trap: 'Mono absoluto debajo de 130 Hz',
          reggaeton: 'Mono debajo de 120 Hz',
          salsa: 'Mono debajo de 100 Hz',
        },
        why: 'Evita cancelaciones de fase y asegura que el bajo pegue igual en cualquier sistema.',
      },
      {
        name: 'Apertura en agudos',
        values: {
          general: '+10% sutil en agudos',
          pop: '+15% amplio y envolvente',
          trap: '+15% contraste centro/lados',
          reggaeton: '+10% a +15%',
          salsa: 'Natural (±5%)',
        },
        why: 'Solo se ensanchan frecuencias altas; la voz principal y el bajo quedan anclados al centro.',
      },
    ],
  },
  {
    id: 'master-limiter',
    channel: 'master',
    orderLabel: 'Paso 4 del Máster · Siempre último',
    simpleTitle: 'Volumen Comercial y Techo de Seguridad',
    toolCategory: 'Limitador (True Peak Limiter)',
    humanSummary:
      'Es el guardián final de la cadena. Sube el volumen general de tu canción para que compita con otros temas en Spotify o YouTube, mientras pone un "techo invisible" para que ningún pico rompa ni cruja.',
    ifMissing: 'Tu canción exportada va a sonar mucho más bajita que cualquier tema comercial cuando la compares.',
    ifTooMuch: 'Todo suena distorsionado, cansador al oído y el golpe de la batería desaparece aplastado contra el techo.',
    visual: {
      kind: 'limiter',
      byGenre: {
        general: { targetLufs: -14, ceilingLabel: '-1.0 dBTP' },
        pop: { targetLufs: -12, ceilingLabel: '-1.0 dBTP' },
        trap: { targetLufs: -10, ceilingLabel: '-1.0 dBTP' },
        reggaeton: { targetLufs: -10.5, ceilingLabel: '-1.0 dBTP' },
        salsa: { targetLufs: -14.5, ceilingLabel: '-1.0 dBTP' },
      },
    },
    freePlugins: 'LoudMax (gratis) · Limiter nativo con True Peak activo · Youlean Loudness Meter (medidor gratis)',
    studioPlugins: 'FabFilter Pro-L 2 · iZotope Ozone Maximizer · Weiss MM-1',
    params: [
      {
        name: 'Techo máximo (Output Ceiling)',
        values: {
          general: '-1.0 dBTP (True Peak ON)',
          pop: '-1.0 dBTP (True Peak ON)',
          trap: '-1.0 dBTP (True Peak ON)',
          reggaeton: '-1.0 dBTP (True Peak ON)',
          salsa: '-1.0 dBTP (True Peak ON)',
        },
        why: 'Dejar 1 dB de margen evita distorsión cuando Spotify/YouTube convierten tu WAV a streaming.',
      },
      {
        name: 'Volumen integrado (LUFS)',
        values: {
          general: '-13 a -14 LUFS',
          pop: '-11 a -13 LUFS',
          trap: '-9 a -11 LUFS',
          reggaeton: '-10 a -12 LUFS',
          salsa: '-14 a -16 LUFS',
        },
        why: 'Equilibrio entre sonoridad competitiva y conservar la vida de la mezcla (sin reducir más de 3 dB constantes).',
      },
    ],
  },

  // ═══════════════ CANAL VOCAL ═══════════════
  {
    id: 'vocal-pitch',
    channel: 'vocal',
    orderLabel: 'Paso 1 de Voz',
    simpleTitle: 'Afinar la Interpretación',
    toolCategory: 'Corrección de Afinación (Melodyne / Auto-Tune)',
    humanSummary:
      'Acomoda las notas que quedaron apenas corridas de tono. Puede usarse de forma invisible (que nadie note que está puesto) o bien rápido para lograr ese color moderno típico del género urbano.',
    ifMissing: 'Incluso con buena mezcla, una nota desafinada hace que la grabación suene amateur de inmediato.',
    ifTooMuch: 'Si la escala elegida no coincide con el beat o la velocidad está al máximo sin querer, la voz tiembla como un robot.',
    visual: {
      kind: 'pitch',
      byGenre: {
        general: { snap: 0.55, speedLabel: 'Natural (30–40)' },
        pop: { snap: 0.72, speedLabel: 'Pulido e invisible (20–30)' },
        trap: { snap: 0.96, speedLabel: 'Efecto moderno rápido (0–10)' },
        reggaeton: { snap: 0.84, speedLabel: 'Presente con onda (10–20)' },
        salsa: { snap: 0.4, speedLabel: 'Muy orgánico (40–55)' },
      },
    },
    freePlugins: 'Melda MAutoPitch (gratis) · Graillon 2 Free · Flex Pitch (Logic)',
    studioPlugins: 'Celemony Melodyne 5 (nota por nota) + Antares Auto-Tune Pro / Waves Tune Real-Time',
    params: [
      {
        name: 'Tonalidad (Key & Scale)',
        values: {
          general: 'Misma escala exacta del Beat',
          pop: 'Escala exacta del Beat',
          trap: 'Escala exacta del 808 / Beat',
          reggaeton: 'Escala exacta del Beat',
          salsa: 'Cromático o escala suave en Melodyne',
        },
        why: 'Antes de mover cualquier perilla, el plugin tiene que saber en qué tono está la canción.',
      },
      {
        name: 'Velocidad (Retune Speed)',
        values: {
          general: '30 a 40 · Humanize 50%',
          pop: '20 a 30 · Humanize 40%',
          trap: '0 a 10 (efecto deliberado)',
          reggaeton: '10 a 20 · Humanize 40%',
          salsa: '40 a 50 (solo apoyo sutil)',
        },
        why: 'Números bajos corrigen al instante (robótico); números medios respetan el vibrato humano.',
      },
    ],
  },
  {
    id: 'vocal-clean',
    channel: 'vocal',
    orderLabel: 'Paso 2 de Voz',
    simpleTitle: 'Limpiar el "Barro" y Ruidos Graves',
    toolCategory: 'Ecualizador de Limpieza (EQ Pre + Gate)',
    humanSummary:
      'Quita lo que sobra antes de embellecer: vibraciones del pie de micrófono, aire acondicionado y esa zona grave-media que hace que la voz suene encerrada como adentro de una caja de cartón.',
    ifMissing: 'Cuando después comprimas la voz, vas a subir también toda la suciedad y el sonido encajonado del cuarto.',
    ifTooMuch: 'Si cortás demasiado arriba, la voz pierde cuerpo y queda finita como hablada por teléfono.',
    visual: {
      kind: 'eq',
      bandsByGenre: {
        general: [
          { freq: 105, gain: -9, type: 'lowcut', label: 'Corte 105Hz' },
          { freq: 300, gain: -2.5, type: 'bell', label: 'Quitar barro' },
        ],
        pop: [
          { freq: 110, gain: -9, type: 'lowcut', label: 'Corte 110Hz' },
          { freq: 300, gain: -2.5, type: 'bell', label: 'Limpieza' },
        ],
        trap: [
          { freq: 120, gain: -9, type: 'lowcut', label: 'Corte 120Hz' },
          { freq: 260, gain: -3, type: 'bell', label: 'Despejar 808' },
        ],
        reggaeton: [
          { freq: 100, gain: -9, type: 'lowcut', label: 'Corte 100Hz' },
          { freq: 280, gain: -2.5, type: 'bell', label: 'Quitar barro' },
        ],
        salsa: [
          { freq: 85, gain: -9, type: 'lowcut', label: 'Corte suave 85Hz' },
          { freq: 340, gain: -2, type: 'bell', label: 'Cuerpo limpio' },
        ],
      },
    },
    freePlugins: 'EQ nativo del DAW + Noise Gate nativo · TDR Nova (gratis)',
    studioPlugins: 'FabFilter Pro-Q 3 + FabFilter Pro-G (Gate)',
    params: [
      {
        name: 'Filtro de graves (Low Cut / High-Pass)',
        values: {
          general: '100–115 Hz (18 dB/oct)',
          pop: '110 Hz (18 dB/oct)',
          trap: '120 Hz (24 dB/oct)',
          reggaeton: '100 Hz (18 dB/oct)',
          salsa: '85 Hz (12 dB/oct, preservar pecho)',
        },
        why: 'La voz humana casi no tiene notas útiles ahí abajo, solo ruido de ambiente y golpes de aire.',
      },
      {
        name: 'Zona de encajonamiento ("Barro")',
        values: {
          general: '-2 a -3 dB entre 280–400 Hz',
          pop: '-2 dB @ 300 Hz',
          trap: '-3 dB @ 250–300 Hz',
          reggaeton: '-2.5 dB @ 280 Hz',
          salsa: '-2 dB @ 350 Hz',
        },
        why: 'Despeja la opacidad del cuarto casero y deja que la letra se entienda clara.',
      },
    ],
  },
  {
    id: 'vocal-deesser',
    channel: 'vocal',
    orderLabel: 'Paso 3 de Voz',
    simpleTitle: 'Domar las "S" que Lastiman',
    toolCategory: 'De-Esser',
    humanSummary:
      'Actúa solo durante la fracción de segundo en que pronunciás una "S", "SH" o "CH" filosa, bajándola suavemente sin apagar el brillo del resto de las palabras.',
    ifMissing: 'Al darle brillo o subir el volumen en el máster, cada "S" va a pinchar el oído en auriculares.',
    ifTooMuch: 'Si baja de más, el cantante empieza a sonar con ceceo (como si pronunciara la "S" como "Z").',
    visual: {
      kind: 'eq',
      bandsByGenre: {
        general: [{ freq: 6500, gain: -5.5, type: 'bell', label: 'Solo en las "S"' }],
        pop: [{ freq: 7000, gain: -6, type: 'bell', label: 'Control S (7kHz)' }],
        trap: [{ freq: 6000, gain: -5, type: 'bell', label: 'Control S (6kHz)' }],
        reggaeton: [{ freq: 6500, gain: -6, type: 'bell', label: 'Control S' }],
        salsa: [{ freq: 5800, gain: -4.5, type: 'bell', label: 'Sutil' }],
      },
    },
    freePlugins: 'T-De-Esser 2 (Techivation, gratis) · DeEsser 2 nativo',
    studioPlugins: 'FabFilter Pro-DS · Waves Renaissance DeEsser · Oeksound Soothe2',
    params: [
      {
        name: 'Zona y reducción en cada "S"',
        values: {
          general: '5.5 a 8 kHz · Reducción -4 a -7 dB',
          pop: '6 a 8.5 kHz · Reducción -6 dB',
          trap: '5.5 a 7.5 kHz · Reducción -5 dB',
          reggaeton: '6 a 8 kHz · Reducción -6 dB',
          salsa: '5.5 a 7 kHz · Reducción -4 dB',
        },
        why: 'El medidor tiene que quedarse quieto mientras cantás vocales y moverse únicamente en las eses.',
      },
    ],
  },
  {
    id: 'vocal-comp',
    channel: 'vocal',
    orderLabel: 'Paso 4 de Voz',
    simpleTitle: 'Emparejar el Volumen de la Voz',
    toolCategory: 'Compresor Vocal',
    humanSummary:
      'Al cantar siempre hay sílabas fuertes y finales de frase bajitos. El compresor baja automáticamente los gritos y nos permite subir toda la voz para que cada palabra de la letra se escuche firme al frente.',
    ifMissing: 'Algunas palabras saltan fuera del beat y la mitad de la letra se pierde enterrada en la música.',
    ifTooMuch: 'La voz queda ahogada, sin emoción, y las respiraciones entre frases suben como un huracán.',
    visual: {
      kind: 'compressor',
      byGenre: {
        general: { threshold: -20, ratio: 3, reductionLabel: '-4 a -6 dB en picos' },
        pop: { threshold: -21, ratio: 3.5, reductionLabel: '-5 a -7 dB firme' },
        trap: { threshold: -17, ratio: 5, reductionLabel: '-6 a -8 dB al frente' },
        reggaeton: { threshold: -19, ratio: 4, reductionLabel: '-5 a -7 dB con punch' },
        salsa: { threshold: -18, ratio: 2.5, reductionLabel: '-3 a -5 dB natural' },
      },
    },
    freePlugins: 'Compresor nativo del DAW · Analog Obsession LALA / FETISH (gratis)',
    studioPlugins: 'FabFilter Pro-C 2 · UAD / Waves CLA-76 (1176) + Teletronix LA-2A',
    params: [
      {
        name: 'Ratio y Reducción (GR)',
        values: {
          general: 'Ratio 3:1 · GR -4 a -6 dB',
          pop: 'Ratio 3:1 a 4:1 · GR -5 a -7 dB',
          trap: 'Ratio 4:1 a 6:1 · GR -6 a -8 dB',
          reggaeton: 'Ratio 4:1 · GR -5 a -7 dB',
          salsa: 'Ratio 2.5:1 · GR -3 a -5 dB',
        },
        why: 'Mantiene la voz clavada adelante en la mezcla sin tener que subir el volumen a mano.',
      },
      {
        name: 'Attack y Release',
        values: {
          general: 'Attack 20–25 ms · Release 80–90 ms',
          pop: 'Attack 20 ms · Release 80 ms',
          trap: 'Attack 10–15 ms · Release 60 ms',
          reggaeton: 'Attack 15–20 ms · Release 75 ms',
          salsa: 'Attack 30–35 ms · Release 110 ms',
        },
        why: 'Deja que las consonantes tengan dicción y suelta rápido antes de la siguiente sílaba.',
      },
    ],
  },
  {
    id: 'vocal-color',
    channel: 'vocal',
    orderLabel: 'Paso 5 de Voz',
    simpleTitle: 'Dar Presencia, Aire y Calidez',
    toolCategory: 'EQ de Color + Saturación Suave',
    humanSummary:
      'Ahora que la voz ya está limpia y pareja, le damos carácter: un toque de presencia para que corte sobre la música, "aire" arriba para que suene cara, y una pizca de saturación cálida.',
    ifMissing: 'La voz suena correcta y prolija, pero un poco opaca o "plana" comparada con discos comerciales.',
    ifTooMuch: 'Demasiado brillo vuelve la voz metálica y fatigante a los pocos segundos de escucha.',
    visual: {
      kind: 'eq',
      bandsByGenre: {
        general: [
          { freq: 3800, gain: 2, type: 'bell', label: 'Presencia' },
          { freq: 10000, gain: 1.8, type: 'highshelf', label: 'Aire' },
        ],
        pop: [
          { freq: 4000, gain: 2.5, type: 'bell', label: 'Presencia Pop' },
          { freq: 11000, gain: 2.8, type: 'highshelf', label: 'Mucho aire' },
        ],
        trap: [
          { freq: 3000, gain: 1.5, type: 'bell', label: 'Corte medio' },
          { freq: 8500, gain: 1.2, type: 'highshelf', label: 'Brillo controlado' },
        ],
        reggaeton: [
          { freq: 3200, gain: 2.2, type: 'bell', label: 'Corte vocal' },
          { freq: 9500, gain: 2, type: 'highshelf', label: 'Aire' },
        ],
        salsa: [
          { freq: 3500, gain: 1.5, type: 'bell', label: 'Claridad' },
          { freq: 10000, gain: 1, type: 'highshelf', label: 'Seda' },
        ],
      },
    },
    freePlugins: 'Softube Saturation Knob (gratis) + EQ nativo · Fresh Air (con moderación, gratis)',
    studioPlugins: 'Maag EQ4 · FabFilter Saturn 2 · Soundtoys Decapitator (Mix bajo)',
    params: [
      {
        name: 'Presencia y Aire',
        values: {
          general: '+1.5 a +2 dB @ 3.5–4 kHz · +1.5 dB @ 10 kHz',
          pop: '+2.5 dB @ 4 kHz · +3 dB @ 10–12 kHz',
          trap: '+1.5 dB @ 3 kHz · +1 dB @ 8 kHz',
          reggaeton: '+2 dB @ 3.2 kHz · +2 dB @ 10 kHz',
          salsa: '+1.5 dB @ 3.5 kHz · +1 dB @ 10 kHz',
        },
        why: 'En 3–4 kHz el oído humano reconoce las consonantes; arriba de 10 kHz siente cercanía y aire.',
      },
      {
        name: 'Saturación armónica',
        values: {
          general: 'Tipo Cinta (Tape) · Mix 15–25%',
          pop: 'Tape suave · Mix 20%',
          trap: 'Tube (Válvula) · Mix 25–30%',
          reggaeton: 'Tape/Tube · Mix 25%',
          salsa: 'Tape muy sutil · Mix 10%',
        },
        why: 'Suma grosor sin necesidad de subir el fader de volumen.',
      },
    ],
  },
  {
    id: 'vocal-space',
    channel: 'vocal',
    orderLabel: 'Paso 6 de Voz (Por canal auxiliar)',
    simpleTitle: 'Espacio y Profundidad (Reverb & Delay)',
    toolCategory: 'Ambiente en Paralelo (Send / Bus)',
    humanSummary:
      'Crea la habitación virtual donde vive el cantante para que la voz no suene seca. Truco profesional: se manda una copia de la voz a un canal aparte para sumar ambiente sin lavar la voz principal.',
    ifMissing: 'La voz suena excesivamente seca, pegada al vidrio y desconectada de la atmósfera musical.',
    ifTooMuch: 'Efecto "baño público": el eco tapa las palabras que siguen y manda la voz al fondo de la mezcla.',
    visual: {
      kind: 'space',
      byGenre: {
        general: { decaySec: 1.4, roomLabel: 'Room / Plate equilibrado' },
        pop: { decaySec: 2.2, roomLabel: 'Hall amplio y envolvente' },
        trap: { decaySec: 0.9, roomLabel: 'Room corto y cercano' },
        reggaeton: { decaySec: 1.2, roomLabel: 'Room rítmico e íntimo' },
        salsa: { decaySec: 1.8, roomLabel: 'Plate clásico cálido' },
      },
    },
    freePlugins: 'Valhalla Supermassive (gratis) · OrilRiver (gratis) · Reverb/Delay nativos del DAW',
    studioPlugins: 'Valhalla VintageVerb + Soundtoys EchoBoy / Valhalla Delay',
    params: [
      {
        name: 'Duración de Reverb (Decay) + Pre-Delay',
        values: {
          general: 'Decay 1.3–1.5 s · Pre-delay 20–25 ms',
          pop: 'Hall · Decay 2.0–2.3 s · Pre-delay 25 ms',
          trap: 'Room · Decay 0.7–1.0 s · Pre-delay 10–15 ms',
          reggaeton: 'Room · Decay 1.1–1.3 s · Pre-delay 15–20 ms',
          salsa: 'Plate · Decay 1.6–1.8 s · Pre-delay 20 ms',
        },
        why: 'El Pre-delay separa unos milisegundos la voz seca de la cola de reverb para que nunca pierda claridad.',
      },
      {
        name: 'Limpieza del canal de efecto',
        values: {
          general: 'Cortar graves < 150 Hz y agudos > 7 kHz en la reverb',
          pop: 'Low Cut 150 Hz · High Cut 8 kHz',
          trap: 'Low Cut 180 Hz · High Cut 6 kHz',
          reggaeton: 'Low Cut 160 Hz · High Cut 7 kHz',
          salsa: 'Low Cut 140 Hz · High Cut 7.5 kHz',
        },
        why: 'Evita que el eco ensucie los bajos o multiplique las "S".',
      },
    ],
  },

  // ═══════════════ CANAL BEAT ═══════════════
  {
    id: 'beat-gain',
    channel: 'beat',
    orderLabel: 'Paso 1 del Beat',
    simpleTitle: 'Bajar el Volumen del Beat (Dejar Aire)',
    toolCategory: 'Nivelación Inicial (Gain Staging)',
    humanSummary:
      'Los beats descargados de YouTube o BeatStars ya vienen al volumen máximo. Si intentás cantar encima sin bajarlo, no queda espacio físico para tu voz y todo satura en rojo.',
    ifMissing: 'Terminás subiendo tu voz al máximo, todo satura y el Limitador del Máster se ahoga.',
    ifTooMuch: 'Si lo bajás de más (-20 dB), perdés referencia; con bajar entre -6 y -9 dB suele alcanzar perfecto.',
    visual: {
      kind: 'limiter',
      byGenre: {
        general: { targetLufs: -18, ceilingLabel: 'Bajar beat -6 a -8 dB' },
        pop: { targetLufs: -18, ceilingLabel: 'Bajar beat -6 a -8 dB' },
        trap: { targetLufs: -17, ceilingLabel: 'Bajar beat -6 dB' },
        reggaeton: { targetLufs: -17, ceilingLabel: 'Bajar beat -6 a -7 dB' },
        salsa: { targetLufs: -18, ceilingLabel: 'Margen limpio -6 dB' },
      },
    },
    freePlugins: 'Fader o plugin de Ganancia (Gain / Utility) nativo del DAW',
    studioPlugins: 'No requiere plugins externos (¡y nunca comprimas de nuevo un beat ya masterizado!)',
    params: [
      {
        name: 'Ganancia de entrada del Beat',
        values: {
          general: '-6 a -8 dB antes de empezar a mezclar',
          pop: '-7 a -9 dB (la voz manda)',
          trap: '-6 dB (mantener impacto del 808)',
          reggaeton: '-6 a -7 dB',
          salsa: '-6 dB (si es pista estéreo)',
        },
        why: 'Te devuelve margen limpio (headroom) para que voz + beat lleguen sanos al canal Máster.',
      },
    ],
  },
  {
    id: 'beat-pocket',
    channel: 'beat',
    orderLabel: 'Paso 2 del Beat',
    simpleTitle: 'Abrirle un "Bolsillo" a la Voz',
    toolCategory: 'Ecualizador en el Beat (EQ Complementario)',
    humanSummary:
      'En vez de subir la voz cada vez más fuerte cuando los instrumentos la tapan, bajamos apenas una curvita suave en el beat justo en la zona donde vive la claridad de la voz humana.',
    ifMissing: 'Las guitarras, pianos o sintes pelean cabeza a cabeza contra la letra de tu canción.',
    ifTooMuch: 'Si hacés un pozo enorme en el instrumental, el beat pierde toda su energía cuando el cantante calla.',
    visual: {
      kind: 'eq',
      bandsByGenre: {
        general: [{ freq: 2800, gain: -2.8, type: 'bell', label: 'Hueco para la voz' }],
        pop: [{ freq: 3000, gain: -3.5, type: 'bell', label: 'Espacio vocal Pop' }],
        trap: [{ freq: 2500, gain: -2.8, type: 'bell', label: 'Hueco voz (808 intacto)' }],
        reggaeton: [{ freq: 2800, gain: -3, type: 'bell', label: 'Hueco voz (Dembow intacto)' }],
        salsa: [{ freq: 2500, gain: -2, type: 'bell', label: 'Corte fino (cuidar bronces)' }],
      },
    },
    freePlugins: 'EQ nativo del DAW · TDR Nova (con sidechain dinámico gratis)',
    studioPlugins: 'FabFilter Pro-Q 3 (banda dinámica en Mid) · Trackspacer 2.5',
    params: [
      {
        name: 'Pequeño corte en zona de presencia',
        values: {
          general: '-2 a -3 dB entre 2.5 y 3 kHz (en canal Mid si podés)',
          pop: '-3 a -4 dB @ 3 kHz',
          trap: '-2.5 a -3 dB @ 2.5 kHz · NO tocar graves del 808',
          reggaeton: '-3 dB @ 2.8–3 kHz · NO tocar 80–120 Hz',
          salsa: '-2 dB fino (Q 2.5) @ 2.5 kHz',
        },
        why: 'Encaja la voz adentro del instrumental como una pieza de rompecabezas.',
      },
    ],
  },
]

export const DIAGNOSTICS: DiagnosticItem[] = [
  {
    id: 'diag-karaoke',
    symptom: 'La voz suena como "karaoke" pegada arriba de la pista',
    everydayDescription: 'Se escucha la voz por un lado y el beat por otro, como si no pertenecieran al mismo disco.',
    quickFix:
      'Sumá un toque de "pegamento" suave en el Máster (-1 a -2 dB) y asegurate de tener un ambiente corto (Room) en la voz.',
    targetChannel: 'master',
    targetStepId: 'master-glue',
    targetStepLabel: 'Ver Pegamento Musical en el Máster',
  },
  {
    id: 'diag-buried',
    symptom: 'La música tapa la voz y no se entiende la letra',
    everydayDescription: 'Por más que subís la voz, ciertas palabras desaparecen cuando explota el estribillo.',
    quickFix:
      'Primero emparejá la voz con el Compresor Vocal y después bajá apenas -2.5 dB alrededor de 2.5–3 kHz en el Beat.',
    targetChannel: 'beat',
    targetStepId: 'beat-pocket',
    targetStepLabel: 'Ver cómo abrirle hueco en el Beat',
  },
  {
    id: 'diag-boxy',
    symptom: 'La voz suena opaca, encerrada o "adentro de un tubo"',
    everydayDescription: 'Falta claridad, como si hubieras cantado tapándote con una frazada o en un cuarto chico.',
    quickFix:
      'Limpiá entre -2 y -3 dB en la zona de "barro" (280–350 Hz) antes del compresor y activá el corte de graves en 100 Hz.',
    targetChannel: 'vocal',
    targetStepId: 'vocal-clean',
    targetStepLabel: 'Ver Limpieza Inicial de Voz',
  },
  {
    id: 'diag-harsh',
    symptom: 'Las "S" pinchan los oídos al subir el volumen',
    everydayDescription: 'La voz tiene lindo brillo, pero cada "s", "ts" o "ch" molesta en auriculares.',
    quickFix:
      'Ajustá el De-Esser entre 6 y 8 kHz para que actúe únicamente cuando suenan las eses (-5 a -6 dB).',
    targetChannel: 'vocal',
    targetStepId: 'vocal-deesser',
    targetStepLabel: 'Ver cómo domar las "S"',
  },
  {
    id: 'diag-phone-bass',
    symptom: 'Explota en auriculares, pero en el celular desaparecen los bajos',
    everydayDescription: 'En el parlante del teléfono la canción pierde todo el peso y queda flaca.',
    quickFix:
      'Tus sub-graves están abiertos en estéreo y se cancelan entre sí. Poné todo lo menor a 120 Hz en Mono en el Máster.',
    targetChannel: 'master',
    targetStepId: 'master-stereo',
    targetStepLabel: 'Ver Orden del Espacio en el Máster',
  },
  {
    id: 'diag-clip',
    symptom: 'Cruje o distorsiona feo en las partes fuertes',
    everydayDescription: 'Al exportar la canción se escuchan chasquidos o el golpe del bombo suena roto.',
    quickFix:
      'El Limitador del Máster está saturado. Fijá el techo en -1.0 dBTP y bajá 2–3 dB el Beat y la Voz antes de llegar al Máster.',
    targetChannel: 'master',
    targetStepId: 'master-limiter',
    targetStepLabel: 'Ver Limitador Final del Máster',
  },
]

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Cadena de audio',
    plainMeaning: 'La fila india de herramientas por las que pasa un sonido de arriba hacia abajo.',
    example: 'Igual que al cocinar: primero lavás (limpieza), después cortás parejo (compresión) y al final condimentás (brillo y reverb).',
  },
  {
    term: 'dB (Decibel)',
    plainMeaning: 'La regla con la que medimos cambios de volumen. En digital, 0 dB es el techo máximo antes de romper.',
    example: 'Dejar tu mezcla picando en -6 dB antes del Máster es dejar espacio seguro para trabajar.',
  },
  {
    term: 'Hz / kHz (Frecuencias)',
    plainMeaning: 'Qué tan grave o agudo es un sonido. Números bajos (60 Hz) son sub-bajos; altos (10 kHz) son brillo y aire.',
    example: '1 kHz equivale a 1.000 Hz. La claridad de la voz humana vive cerca de los 3 kHz.',
  },
  {
    term: 'Threshold (Umbral)',
    plainMeaning: 'La línea a partir de la cual un compresor o de-esser se despierta y empieza a actuar.',
    example: 'Si el sonido viene suave por debajo del umbral, el plugin no lo toca; cuando supera la línea, lo controla.',
  },
  {
    term: 'LUFS',
    plainMeaning: 'El volumen real que siente el oído humano a lo largo de toda una canción terminada.',
    example: 'Un tema urbano moderno suele masterizarse entre -9 y -12 LUFS; algo acústico entre -14 y -16 LUFS.',
  },
  {
    term: 'Send / Canal Auxiliar',
    plainMeaning: 'Mandar una copia de la voz a un canal vecino donde está el eco o reverb, en vez de enchufarlo encima.',
    example: 'Así tu voz original queda 100% nítida adelante y vos sumás ambiente por detrás a gusto.',
  },
]
