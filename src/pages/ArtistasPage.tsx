import { useEffect, useMemo, useState } from 'react'
import {
  ARTISTS_ROSTER,
  type ArtistCategory,
  type ArtistProfile,
  type ArtistTrack,
} from '@/lib/artistsData'
import { STUDIO_CONFIG } from '@/lib/studioConfig'
import { AppLink, useAppNavigate, useAppSearch } from '@/router'

const CATEGORIES: ('Todos' | ArtistCategory)[] = [
  'Todos',
  'Solista / MC',
  'Banda / Colectivo',
  'Productor / Beatmaker',
]

const TRACKS_PER_PAGE = 6

function ArtistDetailView({ artist }: { artist: ArtistProfile }) {
  const navigate = useAppNavigate()
  const [selectedAlbum, setSelectedAlbum] = useState<string>('Todos')
  const [trackQuery, setTrackQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(TRACKS_PER_PAGE)
  const [activeTrack, setActiveTrack] = useState<ArtistTrack | null>(artist.tracks?.[0] ?? null)
  const [copiedLink, setCopiedLink] = useState(false)

  useEffect(() => {
    setSelectedAlbum('Todos')
    setTrackQuery('')
    setVisibleCount(TRACKS_PER_PAGE)
    setActiveTrack(artist.tracks?.[0] ?? null)
  }, [artist.id, artist.tracks])

  const albums = useMemo(() => {
    if (!artist.tracks) return []
    const unique = Array.from(new Set(artist.tracks.map((t) => t.album)))
    return unique.length > 1 ? ['Todos', ...unique] : unique
  }, [artist.tracks])

  const filteredTracks = useMemo(() => {
    if (!artist.tracks) return []
    const q = trackQuery.trim().toLowerCase()
    return artist.tracks.filter((tr) => {
      const matchAlbum = selectedAlbum === 'Todos' || tr.album === selectedAlbum
      if (!matchAlbum) return false
      if (!q) return true
      return tr.title.toLowerCase().includes(q) || tr.album.toLowerCase().includes(q)
    })
  }, [artist.tracks, selectedAlbum, trackQuery])

  const visibleTracks = filteredTracks.slice(0, visibleCount)

  const handleCopyProfileLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2500)
    } catch {
      setCopiedLink(false)
    }
  }

  const studioWhatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hola El Vértice Estudio! Quiero consultar por booking / colaboración con ${artist.stageName}.`,
  )}`

  const businessMailUrl = artist.socials?.businessEmail
    ? `mailto:${artist.socials.businessEmail}?subject=${encodeURIComponent(
        `Contacto Empresarial / Booking — ${artist.stageName}`,
      )}`
    : null

  const artistAccent = artist.accentColor || 'var(--acc)'

  return (
    <main style={{ ['--artist-acc' as string]: artistAccent }}>
      {/* Banner visual con la vibra propia de cada artista */}
      <section className="artist-vibe-hero">
        <div
          className="artist-vibe-bg"
          style={{ backgroundImage: `url(${artist.bannerImage || artist.image})` }}
          aria-hidden="true"
        />
        <div className="wrap artist-vibe-inner">
          <div className="artist-vibe-topbar">
            <button
              type="button"
              className="btn-ghost"
              onClick={() => navigate('/artistas')}
              style={{
                minHeight: '36px',
                padding: '7px 14px',
                fontSize: '11.5px',
                color: '#f7f5f0',
                borderColor: 'rgba(255,255,255,0.35)',
                background: 'rgba(20,20,22,0.4)',
              }}
            >
              ← Volver al roster
            </button>

            <button
              type="button"
              className="tm-social-btn"
              onClick={handleCopyProfileLink}
              style={{
                color: '#f7f5f0',
                borderColor: 'rgba(255,255,255,0.3)',
                background: 'rgba(20,20,22,0.5)',
              }}
            >
              {copiedLink ? '✓ Link copiado para Instagram / Bio' : '🔗 Copiar link de este perfil'}
            </button>
          </div>

          <div className="artist-vibe-title-block">
            <p className="kicker" style={{ color: '#e5c185', marginBottom: '8px' }}>
              PERFIL OFICIAL · {artist.category.toUpperCase()}
            </p>
            <h1 className="display-xl" style={{ color: '#ffffff', fontSize: 'clamp(34px, 5.5vw, 68px)', marginBottom: '8px' }}>
              {artist.stageName}
            </h1>
            <p style={{ margin: 0, color: 'rgba(247,245,240,0.9)', fontSize: '1rem', maxWidth: '58ch' }}>
              {artist.tagline}
            </p>
          </div>
        </div>
      </section>

      <section className="pad-sm" style={{ borderBottom: '1px solid var(--line)' }}>
        <div className="wrap">

          <div className="tm-modal-grid">
            {/* Columna izquierda: Foto + Ficha técnica + Redes + Datos del Estudio */}
            <div className="tm-modal-left">
              <img
                src={artist.image}
                alt={artist.stageName}
                className="tm-modal-photo"
              />

              <div className="tm-modal-meta-box">
                <div className="tm-meta-row">
                  <span>Estado</span>
                  <strong>{artist.marketStatus}</strong>
                </div>
                <div className="tm-meta-row">
                  <span>Sencillos</span>
                  <strong>{artist.singlesCount}</strong>
                </div>
                <div className="tm-meta-row">
                  <span>Repertorio</span>
                  <strong>{artist.repertoireFormat}</strong>
                </div>
                <div className="tm-meta-row">
                  <span>Base</span>
                  <strong>{artist.city}</strong>
                </div>
                <div className="tm-meta-row">
                  <span>Desde</span>
                  <strong>{artist.sinceYear}</strong>
                </div>
              </div>

              {artist.socials && (
                <div className="tm-socials-box">
                  <p className="tm-block-title" style={{ marginBottom: '8px' }}>
                    Redes &amp; Contacto Empresarial
                  </p>
                  <div className="tm-social-links">
                    {artist.socials.youtube && (
                      <a
                        href={artist.socials.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tm-social-btn"
                      >
                        YouTube ↗
                      </a>
                    )}
                    {artist.socials.instagram && (
                      <a
                        href={artist.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tm-social-btn"
                      >
                        Instagram ↗
                      </a>
                    )}
                    {artist.socials.spotify && (
                      <a
                        href={artist.socials.spotify}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tm-social-btn"
                      >
                        Spotify ↗
                      </a>
                    )}
                    {artist.socials.tiktok && (
                      <a
                        href={artist.socials.tiktok}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tm-social-btn"
                      >
                        TikTok ↗
                      </a>
                    )}
                    {businessMailUrl && artist.socials.businessEmail && (
                      <a href={businessMailUrl} className="tm-social-btn tm-social-email">
                        ✉ {artist.socials.businessEmail}
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Bloque oficial de El Vértice Estudio (Respaldo / Management) */}
              <div className="tm-socials-box" style={{ background: 'var(--black-2)' }}>
                <p className="tm-block-title" style={{ marginBottom: '8px' }}>
                  Respaldo &amp; Management · {STUDIO_CONFIG.brandName}
                </p>
                <p style={{ margin: '0 0 10px', fontSize: '0.8rem', color: 'var(--lead)', lineHeight: 1.5 }}>
                  Productor Principal: <strong>{STUDIO_CONFIG.producerName}</strong> ({STUDIO_CONFIG.producerShortName}).
                  Podés coordinar contrataciones, fechas o colaboraciones directo a través del estudio.
                </p>
                <div className="tm-social-links">
                  <a
                    href={studioWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tm-social-btn tm-social-email"
                  >
                    WhatsApp Estudio: {STUDIO_CONFIG.whatsappDisplay}
                  </a>
                  <a
                    href={STUDIO_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tm-social-btn"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    Instagram {STUDIO_CONFIG.instagramHandle} ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Columna derecha: Presentación, Palabras Clave, Repertorio Escalable, Booking */}
            <div className="tm-modal-right">
              <p className="kicker" style={{ marginBottom: '8px' }}>
                PERFIL OFICIAL · {artist.category.toUpperCase()}
              </p>
              <h1 className="head-lg" style={{ marginBottom: '6px' }}>
                {artist.stageName}
              </h1>
              <p style={{ margin: '0 0 16px', color: 'var(--acc)', fontSize: '0.95rem', fontWeight: 600 }}>
                {artist.primaryRole} · {artist.secondaryRoles.join(' / ')}
              </p>

              <p style={{ margin: '0 0 22px', color: 'var(--lead)', fontSize: '0.98rem', lineHeight: 1.65 }}>
                {artist.bio}
              </p>

              {/* Palabras clave / Vibra del artista */}
              <div className="tm-section-block">
                <h2 className="tm-block-title">Palabras Clave &amp; Identidad</h2>
                <div className="tm-tags">
                  {artist.keywords.map((kw) => (
                    <span key={kw} className="tm-keyword-chip">
                      #{kw}
                    </span>
                  ))}
                  {artist.genres.map((g) => (
                    <span key={g} className="tm-tag">
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              {/* REPERTORIO ESCALABLE + REPRODUCTOR DIRECTO DE YOUTUBE */}
              {artist.tracks && artist.tracks.length > 0 && (
                <div className="tm-section-block">
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      marginBottom: '12px',
                    }}
                  >
                    <h2 className="tm-block-title" style={{ margin: 0 }}>
                      Repertorio &amp; Escucha Directa ({artist.tracks.length} temas)
                    </h2>

                    {artist.tracks.length > 4 && (
                      <input
                        type="search"
                        value={trackQuery}
                        onChange={(e) => {
                          setTrackQuery(e.target.value)
                          setVisibleCount(TRACKS_PER_PAGE)
                        }}
                        placeholder="Filtrar canción..."
                        className="roster-search-input"
                        style={{ maxWidth: '220px', padding: '6px 10px', fontSize: '0.82rem' }}
                      />
                    )}
                  </div>

                  {albums.length > 1 && (
                    <div className="roster-pills" style={{ marginBottom: '12px' }}>
                      {albums.map((alb) => (
                        <button
                          key={alb}
                          type="button"
                          className={`roster-pill ${selectedAlbum === alb ? 'is-active' : ''}`}
                          style={{ padding: '6px 12px', fontSize: '11px' }}
                          onClick={() => {
                            setSelectedAlbum(alb)
                            setVisibleCount(TRACKS_PER_PAGE)
                          }}
                        >
                          {alb}
                        </button>
                      ))}
                    </div>
                  )}

                  {activeTrack && (
                    <div className="tm-player-box">
                      <div className="tm-player-frame">
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${activeTrack.youtubeId}`}
                          title={`${artist.stageName} — ${activeTrack.title}`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                      <div className="tm-player-bar">
                        <div>
                          <strong>{activeTrack.title}</strong>
                          <span>
                            {activeTrack.album} · {activeTrack.role}
                          </span>
                        </div>
                        <a
                          href={activeTrack.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tm-social-btn"
                        >
                          Ver en YouTube ↗
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="tm-tracklist">
                    {visibleTracks.map((tr) => {
                      const isPlaying = activeTrack?.id === tr.id
                      return (
                        <button
                          key={tr.id}
                          type="button"
                          className={`tm-track-row ${isPlaying ? 'is-playing' : ''}`}
                          onClick={() => setActiveTrack(tr)}
                        >
                          <img src={tr.cover} alt={tr.title} className="tm-track-cover" />
                          <div className="tm-track-info">
                            <strong>{tr.title}</strong>
                            <span>
                              {tr.album} · {tr.role}
                            </span>
                          </div>
                          <span className="tm-track-play">{isPlaying ? 'Reproduciendo' : '▶ Escuchar'}</span>
                        </button>
                      )
                    })}
                  </div>

                  {filteredTracks.length > visibleCount && (
                    <div style={{ marginTop: '12px', textAlign: 'center' }}>
                      <button
                        type="button"
                        className="btn-ghost"
                        onClick={() => setVisibleCount((c) => c + TRACKS_PER_PAGE)}
                      >
                        Mostrar más canciones ({filteredTracks.length - visibleCount} restantes)
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Trabajos en El Vértice */}
              <div className="tm-section-block">
                <h2 className="tm-block-title">Trabajos en El Vértice Estudio</h2>
                <ul className="tm-credits-list">
                  {artist.verticeCredits.map((cr) => (
                    <li key={cr.title}>
                      <strong>{cr.title}</strong>
                      <span>{cr.work}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Galería visual del artista */}
              {artist.gallery && artist.gallery.length > 0 && (
                <div className="tm-section-block">
                  <h2 className="tm-block-title">Galería Visual</h2>
                  <div className="artist-gallery-grid">
                    {artist.gallery.map((imgUrl, idx) => (
                      <div key={imgUrl} className="artist-gallery-item">
                        <img
                          src={imgUrl}
                          alt={`${artist.stageName} foto ${idx + 1}`}
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Disponible para */}
              <div className="tm-section-block">
                <h2 className="tm-block-title">Disponible para Contrataciones / Booking</h2>
                <div className="tm-tags">
                  {artist.bookingServices.map((srv) => (
                    <span key={srv} className="tm-tag">
                      {srv}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
                <a
                  href={studioWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent"
                >
                  <span>Consultar Booking por WhatsApp</span>
                  <span className="btn-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                {businessMailUrl && (
                  <a href={businessMailUrl} className="btn-ghost">
                    <span>Enviar Mail Empresarial</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default function ArtistasPage() {
  const search = useAppSearch()
  const navigate = useAppNavigate()
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ArtistCategory>('Todos')
  const [searchQuery, setSearchQuery] = useState('')

  const selectedArtistId = useMemo(() => {
    const params = new URLSearchParams(search)
    return params.get('artista')
  }, [search])

  const selectedArtist = useMemo(
    () => ARTISTS_ROSTER.find((a) => a.id === selectedArtistId) ?? null,
    [selectedArtistId],
  )

  const filteredArtists = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return ARTISTS_ROSTER.filter((artist) => {
      const matchesCategory = selectedCategory === 'Todos' || artist.category === selectedCategory
      if (!matchesCategory) return false
      if (!q) return true
      const haystack = [
        artist.stageName,
        artist.primaryRole,
        artist.city,
        ...artist.genres,
        ...artist.keywords,
        ...artist.bookingServices,
        ...(artist.tracks?.map((t) => t.title) ?? []),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [selectedCategory, searchQuery])

  if (selectedArtist) {
    return <ArtistDetailView artist={selectedArtist} />
  }

  return (
    <main>
      {/* 1. CABECERA EDITORIAL ROSTER */}
      <section className="page-hero" aria-labelledby="artistas-heading">
        <div className="wrap">
          <p className="kicker">ROSTER &amp; PERFILES · EL VÉRTICE ESTUDIO</p>
          <h1 id="artistas-heading" className="display-xl" style={{ maxWidth: '16ch', marginBottom: '20px' }}>
            Perfiles de artistas del <em className="ttl-em">estudio.</em>
          </h1>
          <p className="lead" style={{ maxWidth: '62ch', marginBottom: '32px' }}>
            Cada artista tiene su página propia con repertorio reproducible, palabras clave, redes y contacto para shows o colaboraciones, con el respaldo de{' '}
            <strong style={{ color: 'var(--white)', fontWeight: 600 }}>{STUDIO_CONFIG.brandName}</strong>.
          </p>

          {/* Barra de filtros y búsqueda */}
          <div className="roster-toolbar" role="region" aria-label="Filtros de artistas">
            <div className="roster-pills" role="tablist" aria-label="Filtrar por rol">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`roster-pill ${active ? 'is-active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            <label className="roster-search-wrap">
              <span className="sr-only">Buscar artista, palabra clave, canción o género</span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar artista, vibra, tema, género..."
                className="roster-search-input"
              />
            </label>
          </div>
        </div>
      </section>

      {/* 2. GRILLA DE FICHAS DE ARTISTAS */}
      <section className="pad-sm" aria-label="Listado de artistas">
        <div className="wrap">
          {filteredArtists.length === 0 ? (
            <div className="hairline-cell" style={{ textAlign: 'center', padding: '56px 24px' }}>
              <p style={{ margin: '0 0 12px', color: 'var(--lead)' }}>
                No encontramos artistas con ese filtro.
              </p>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  setSelectedCategory('Todos')
                  setSearchQuery('')
                }}
              >
                Ver todo el roster
              </button>
            </div>
          ) : (
            <div className="tm-grid">
              {filteredArtists.map((artist) => (
                <article
                  key={artist.id}
                  className={`tm-card ${artist.featured ? 'tm-card-featured' : ''}`}
                >
                  <div className="tm-card-media">
                    <img
                      src={artist.image}
                      alt={artist.stageName}
                      width={520}
                      height={520}
                      loading="lazy"
                    />
                    <div className="tm-card-badges">
                      <span
                        className={`tm-status-badge ${
                          artist.marketStatus === 'En Lanzamiento'
                            ? 'is-launch'
                            : artist.marketStatus === 'Disponible Feats & Shows'
                              ? 'is-open'
                              : 'is-roster'
                        }`}
                      >
                        {artist.marketStatus}
                      </span>
                      {artist.featured && <span className="tm-featured-tag">DESTACADO</span>}
                    </div>
                  </div>

                  <div className="tm-card-body">
                    <div className="tm-card-head">
                      <div>
                        <p className="tm-role">{artist.primaryRole}</p>
                        <h2 className="tm-name">{artist.stageName}</h2>
                      </div>
                      <span className="tm-city">{artist.city}</span>
                    </div>

                    <p className="tm-tagline">{artist.tagline}</p>

                    <dl className="tm-specs">
                      <div>
                        <dt>Sencillos</dt>
                        <dd>{artist.singlesCount}</dd>
                      </div>
                      <div>
                        <dt>Repertorio</dt>
                        <dd>{artist.repertoireFormat}</dd>
                      </div>
                      <div>
                        <dt>Géneros</dt>
                        <dd>{artist.genres.slice(0, 2).join(' · ')}</dd>
                      </div>
                    </dl>

                    {/* Palabras clave */}
                    <div className="tm-tags">
                      {artist.keywords.slice(0, 4).map((kw) => (
                        <span key={kw} className="tm-keyword-chip">
                          #{kw}
                        </span>
                      ))}
                    </div>

                    {/* Mini-repertorio clickeable directo si tiene canciones */}
                    {artist.tracks && artist.tracks.length > 0 && (
                      <div className="tm-mini-tracks">
                        <span className="tm-mini-tracks-label">Escuchar lanzamientos:</span>
                        <div className="tm-mini-tracks-row">
                          {artist.tracks.slice(0, 3).map((tr) => (
                            <button
                              key={tr.id}
                              type="button"
                              className="tm-mini-track-btn"
                              onClick={() => navigate(`/artistas?artista=${artist.id}`)}
                              title={`Escuchar ${tr.title}`}
                            >
                              <img src={tr.cover} alt="" width={28} height={28} />
                              <span>▶ {tr.title}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="tm-card-actions">
                      <button
                        type="button"
                        className="btn-accent"
                        style={{ flex: 1, justifyContent: 'center', minHeight: '42px', padding: '10px 16px' }}
                        onClick={() => navigate(`/artistas?artista=${artist.id}`)}
                      >
                        <span>Ver perfil completo</span>
                        <span className="btn-arrow" aria-hidden="true">
                          →
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. CTA PARA SUMAR TU PERFIL AL ROSTER */}
      <section className="pad-sm" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="tm-join-banner">
            <div>
              <p className="kicker" style={{ marginBottom: '10px' }}>
                ¿GRABASTE EN EL VÉRTICE ESTUDIO?
              </p>
              <h2 className="head-lg" style={{ marginBottom: '10px' }}>
                Sumá tu perfil oficial al <em className="ttl-em">roster.</em>
              </h2>
              <p className="lead" style={{ maxWidth: '52ch', fontSize: '0.96rem', margin: 0 }}>
                Tené tu propia página compartible para poner en tu Instagram con tus canciones, palabras clave y contacto comercial con el respaldo del estudio.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a
                href={`https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent('Hola El Vértice Estudio! Quiero sumar mi perfil de artista a la web.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent"
              >
                <span>Quiero mi perfil por WhatsApp</span>
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <AppLink href="/estudio#reservar" className="btn-ghost">
                <span>Ver servicios del estudio</span>
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
