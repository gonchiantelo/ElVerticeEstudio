export type ArtistCategory = 'Solista / MC' | 'Banda / Colectivo' | 'Productor / Beatmaker'

export type MarketStatus = 'En Lanzamiento' | 'Disponible Feats & Shows' | 'Roster Activo'

export type ArtistTrack = {
  id: string
  title: string
  youtubeId: string
  youtubeUrl: string
  cover: string
  role: string
  year?: string
}

export type ArtistSocials = {
  youtube?: string
  instagram?: string
  spotify?: string
  tiktok?: string
  businessEmail?: string
}

export type ArtistProfile = {
  id: string
  stageName: string
  tagline: string
  category: ArtistCategory
  primaryRole: string
  secondaryRoles: string[]
  genres: string[]
  city: string
  sinceYear: string
  marketStatus: MarketStatus
  featured?: boolean
  image: string
  bio: string
  singlesCount: string
  repertoireFormat: string
  bookingServices: string[]
  tracks?: ArtistTrack[]
  socials?: ArtistSocials
  verticeCredits: {
    title: string
    work: string
    year?: string
  }[]
  attributes: {
    label: string
    score: number
  }[]
}

export const ARTISTS_ROSTER: ArtistProfile[] = [
  {
    id: 'goking-5',
    stageName: 'Goking 5',
    tagline: 'Cantautor & Artista residente de El Vértice Estudio · Repertorio propio disponible',
    category: 'Solista / MC',
    primaryRole: 'Artista / Vocalista & Compositor',
    secondaryRoles: ['Intérprete en Vivo', 'Letrista', 'Dirección Creativa'],
    genres: ['Canción', 'Rock / Pop', 'Urbano', 'Acústico'],
    city: 'Buenos Aires, AR',
    sinceYear: '2024',
    marketStatus: 'Disponible Feats & Shows',
    featured: true,
    image: '/media/artist-goking5.jpg',
    singlesCount: '3 Sencillos',
    repertoireFormat: 'Show Solista / Banda',
    bio: 'Goking 5 es artista del roster de El Vértice Estudio. Con una propuesta honesta que cruza canción, guitarras y producción moderna de estudio, presenta un repertorio propio con identidad visual cuidada y proyección para escenarios, eventos y colaboraciones.',
    bookingServices: [
      'Shows en Vivo & Eventos Privados',
      'Featurings / Colaboraciones',
      'Contrataciones Empresariales',
      'Sesiones de Composición',
    ],
    socials: {
      youtube: 'https://www.youtube.com/watch?v=YCmZAX6j2mM',
      instagram: 'https://www.instagram.com/elvertice.estudio/',
      spotify: 'https://open.spotify.com/',
      businessEmail: 'contacto@elverticeestudio.com',
    },
    tracks: [
      {
        id: 'g5-dime-cuando',
        title: 'Dime Cuando',
        youtubeId: 'YCmZAX6j2mM',
        youtubeUrl: 'https://www.youtube.com/watch?v=YCmZAX6j2mM',
        cover: '/media/goking5-dime-cuando.jpg',
        role: 'Sencillo Oficial · El Vértice Estudio',
      },
      {
        id: 'g5-esperando',
        title: 'Esperando',
        youtubeId: 'SJzSMv9zsvI',
        youtubeUrl: 'https://www.youtube.com/watch?v=SJzSMv9zsvI',
        cover: '/media/goking5-esperando.jpg',
        role: 'Sencillo Oficial · El Vértice Estudio',
      },
      {
        id: 'g5-ya-lo-decidi',
        title: 'Ya lo decidí',
        youtubeId: 'ukjBwAguPqs',
        youtubeUrl: 'https://www.youtube.com/watch?v=ukjBwAguPqs',
        cover: '/media/goking5-ya-lo-decidi.jpg',
        role: 'Sencillo Oficial · El Vértice Estudio',
      },
    ],
    verticeCredits: [
      {
        title: 'Dime Cuando · Esperando · Ya lo decidí',
        work: 'Grabación, Producción, Mezcla & Mastering en El Vértice Estudio',
      },
    ],
    attributes: [
      { label: 'Presencia Escénica', score: 94 },
      { label: 'Identidad Vocal', score: 93 },
      { label: 'Composición / Repertorio', score: 92 },
      { label: 'Proyección Comercial', score: 93 },
    ],
  },
  {
    id: 'sorcero',
    stageName: 'Sorcero',
    tagline: 'Rap crudo, barras con peso y producción propia en El Vértice',
    category: 'Solista / MC',
    primaryRole: 'MC / Rapper & Beatmaker',
    secondaryRoles: ['Productor', 'Letrista'],
    genres: ['Hip-Hop', 'Boom Bap', 'Rap Underground'],
    city: 'Buenos Aires, AR',
    sinceYear: '2021',
    marketStatus: 'Disponible Feats & Shows',
    image: '/media/proj-sorcero-word.jpg',
    singlesCount: 'EP + Singles',
    repertoireFormat: 'Live MC / DJ Set',
    bio: 'Referente del rap de la casa. Autor de "W.O.R.D." (6 tracks grabados, mezclados y masterizados en El Vértice Estudio) y "F.T.R.S." junto a Price. Combina lírica afilada con producción de beats clásicos y estética cinematográfica.',
    bookingServices: [
      'Featurings de Rap / Boom Bap',
      'Shows & Cyphers en Vivo',
      'Producción de Beats a Medida',
    ],
    socials: {
      instagram: 'https://www.instagram.com/elvertice.estudio/',
      businessEmail: 'contacto@elverticeestudio.com',
    },
    verticeCredits: [
      {
        title: 'W.O.R.D. (6 Tracks — 13 US, FLY, Ghostface Dealer ft. Giglio, Roc Murcielago, Manu H. & Ari-San, Yahweh)',
        work: 'Grabación, Mix & Master by @elvertice.estudio',
      },
      {
        title: 'F.T.R.S. (Sorcero x Price)',
        work: 'Grabación, Mix & Master by @elvertice.estudio',
      },
    ],
    attributes: [
      { label: 'Lírica & Barras', score: 96 },
      { label: 'Producción / Beats', score: 90 },
      { label: 'Estética Boom Bap', score: 95 },
      { label: 'Solidez en Estudio', score: 92 },
    ],
  },
  {
    id: 'restos-click',
    stageName: 'Restos Click',
    tagline: 'Colectivo de Hip-Hop con sonido oscuro y acabado profesional',
    category: 'Banda / Colectivo',
    primaryRole: 'Colectivo / Crew de Hip-Hop',
    secondaryRoles: ['Producción Colectiva', 'Shows Grupales'],
    genres: ['Hip-Hop', 'Rap', 'Underground'],
    city: 'Buenos Aires, AR',
    sinceYear: '2022',
    marketStatus: 'Roster Activo',
    image: '/media/proj-restos-ciego.jpg',
    singlesCount: 'Lanzamientos',
    repertoireFormat: 'Show Grupal',
    bio: 'Colectivo responsable de "CIEGO" (producido por Price & Restos Click, con participación de Giglio), mezclado y masterizado en El Vértice Estudio. Sonido atmosférico, coros contundentes y gran química grupal.',
    bookingServices: [
      'Shows Grupales / Fechas Hip-Hop',
      'Colaboraciones de Colectivo',
      'Producción de Proyectos',
    ],
    socials: {
      instagram: 'https://www.instagram.com/elvertice.estudio/',
      businessEmail: 'contacto@elverticeestudio.com',
    },
    verticeCredits: [
      {
        title: 'CIEGO',
        work: 'Mix & Master by @elvertice.estudio',
      },
    ],
    attributes: [
      { label: 'Química Grupal', score: 94 },
      { label: 'Atmósfera Sonora', score: 91 },
      { label: 'Impacto en Vivo', score: 90 },
      { label: 'Identidad Visual', score: 93 },
    ],
  },
  {
    id: 'price',
    stageName: 'Price',
    tagline: 'Productor y artista clave en los cruces más fuertes del estudio',
    category: 'Productor / Beatmaker',
    primaryRole: 'Productor / MC',
    secondaryRoles: ['Beatmaker', 'Arreglador'],
    genres: ['Hip-Hop', 'Boom Bap', 'Rap'],
    city: 'Buenos Aires, AR',
    sinceYear: '2021',
    marketStatus: 'Disponible Feats & Shows',
    image: '/media/proj-sorcero-price-ftrs.jpg',
    singlesCount: 'Catálogo Beats',
    repertoireFormat: 'Estudio & Feats',
    bio: 'Pieza clave en proyectos como "F.T.R.S." (junto a Sorcero) y la producción de "CIEGO" (Restos Click). Aporta criterio rítmico, bajos sólidos y producción lista para destacarse en mezcla.',
    bookingServices: [
      'Beats & Producción Ejecutiva',
      'Featurings',
      'Sesiones de Estudio',
    ],
    socials: {
      instagram: 'https://www.instagram.com/elvertice.estudio/',
      businessEmail: 'contacto@elverticeestudio.com',
    },
    verticeCredits: [
      {
        title: 'Sorcero x Price — F.T.R.S.',
        work: 'Grabación, Mix & Master by @elvertice.estudio',
      },
      {
        title: 'Restos Click — CIEGO',
        work: 'Producción · Mix & Master en El Vértice',
      },
    ],
    attributes: [
      { label: 'Beatmaking', score: 93 },
      { label: 'Criterio de Arreglo', score: 91 },
      { label: 'Flow / Entrega', score: 89 },
      { label: 'Trabajo en Equipo', score: 95 },
    ],
  },
  {
    id: 'los-amantes-records',
    stageName: 'Los Amantes Records',
    tagline: 'Sello y colectivo detrás de "Necochea Finest — Tearz"',
    category: 'Banda / Colectivo',
    primaryRole: 'Sello / Colectivo Musical',
    secondaryRoles: ['Curaduría', 'Lanzamientos'],
    genres: ['Hip-Hop', 'Rap Argentino', 'Street'],
    city: 'Necochea / Buenos Aires, AR',
    sinceYear: '2022',
    marketStatus: 'Roster Activo',
    image: '/media/proj-amantes-tearz.jpg',
    singlesCount: 'Sello Activo',
    repertoireFormat: 'Colectivo / Fechas',
    bio: 'Colectivo y sello independiente que confía el mastering de sus lanzamientos a El Vértice Estudio, como "Necochea Finest — Tearz". Estética callejera cuidada y comunidad activa.',
    bookingServices: [
      'Alianzas entre Sellos',
      'Fechas & Giras Independientes',
      'Colaboraciones',
    ],
    socials: {
      instagram: 'https://www.instagram.com/elvertice.estudio/',
      businessEmail: 'contacto@elverticeestudio.com',
    },
    verticeCredits: [
      {
        title: 'Necochea Finest — Tearz',
        work: 'Master by @elvertice.estudio',
      },
    ],
    attributes: [
      { label: 'Curaduría de Sello', score: 92 },
      { label: 'Identidad Regional', score: 95 },
      { label: 'Estética Gráfica', score: 93 },
      { label: 'Alcance de Escena', score: 88 },
    ],
  },
  {
    id: 'pielago',
    stageName: 'Piélago',
    tagline: 'Proyecto de canción y texturas orgánicas grabado en El Vértice',
    category: 'Banda / Colectivo',
    primaryRole: 'Proyecto Musical / Banda',
    secondaryRoles: ['Instrumentación Real', 'Composición'],
    genres: ['Alternativo', 'Indie', 'Canción'],
    city: 'Buenos Aires, AR',
    sinceYear: '2022',
    marketStatus: 'Roster Activo',
    image: '/media/proj-pielago.png',
    singlesCount: 'Álbum / EP',
    repertoireFormat: 'Banda Completa',
    bio: 'Proyecto que explora instrumentos reales, dinámicas amplias y climas profundos. Refleja la faceta orgánica y de banda en vivo de El Vértice Estudio.',
    bookingServices: [
      'Shows en Vivo / Salas',
      'Sesiones Acústicas & Live Sessions',
      'Sincronizaciones',
    ],
    socials: {
      instagram: 'https://www.instagram.com/elvertice.estudio/',
      businessEmail: 'contacto@elverticeestudio.com',
    },
    verticeCredits: [
      {
        title: 'PIÉLAGO',
        work: 'Grabación, Producción & Mezcla en El Vértice Estudio',
      },
    ],
    attributes: [
      { label: 'Instrumentación Real', score: 94 },
      { label: 'Dinámica & Clima', score: 93 },
      { label: 'Identidad Artística', score: 92 },
      { label: 'Sonido en Vivo', score: 91 },
    ],
  },
]
