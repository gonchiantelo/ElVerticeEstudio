import { useMemo, useState } from 'react'
import {
  ARTISTS_ROSTER,
  type ArtistCategory,
  type ArtistProfile,
  type ArtistTrack,
} from '@/lib/artistsData'
import { STUDIO_CONFIG } from '@/lib/studioConfig'
import { AppLink } from '@/router'

const CATEGORIES: ('Todos' | ArtistCategory)[] = [
  'Todos',
  'Solista / MC',
  'Banda / Colectivo',
  'Productor / Beatmaker',
]

export default function ArtistasPage() {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ArtistCategory>('Todos')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeArtist, setActiveArtist] = useState<ArtistProfile | null>(null)
  const [activeTrack, setActiveTrack] = useState<ArtistTrack | null>(null)

  const openArtistModal = (artist: ArtistProfile, initialTrack?: ArtistTrack) => {
    setActiveArtist(artist)
    setActiveTrack(initialTrack ?? artist.tracks?.[0] ?? null)
  }

  const closeArtistModal = () => {
    setActiveArtist(null)
    setActiveTrack(null)
  }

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
        ...artist.bookingServices,
        ...(artist.tracks?.map((t) => t.title) ?? []),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [selectedCategory, searchQuery])

  const getContactHref = (artist: ArtistProfile) => {
    if (artist.socials?.businessEmail) {
      const subject = encodeURIComponent(`Contacto Empresarial / Booking — ${artist.stageName}`)
      return `mailto:${artist.socials.businessEmail}?subject=${subject}`
    }
    return '/estudio#reservar'
  }

  return (
    <main>
      {/* 1. CABECERA EDITORIAL TIPO SCOUTING / TRANSFERMARKT */}
      <section className="page-hero" aria-labelledby="artistas-heading">
        <div className="wrap">
          <p className="kicker">ROSTER &amp; PRESSKIT · EL VÉRTICE ESTUDIO</p>
          <h1 id="artistas-heading" className="display-xl" style={{ maxWidth: '16ch', marginBottom: '20px' }}>
            Perfiles de artistas del <em className="ttl-em">estudio.</em>
          </h1>
          <p className="lead" style={{ maxWidth: '62ch', marginBottom: '32px' }}>
            Fichas técnicas, repertorio reproducible en YouTube, redes oficiales y contacto empresarial de los artistas, MCs, bandas y productores de{' '}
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
              <span className="sr-only">Buscar artista, canción, género o servicio</span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar artista, tema, género, show..."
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

                    {/* Tabla compacta estilo ficha técnica */}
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

                    {/* Mini-repertorio clickeable directo si tiene canciones */}
                    {artist.tracks && artist.tracks.length > 0 && (
                      <div className="tm-mini-tracks">
                        <span className="tm-mini-tracks-label">Escuchar lanzamientos:</span>
                        <div className="tm-mini-tracks-row">
                          {artist.tracks.map((tr) => (
                            <button
                              key={tr.id}
                              type="button"
                              className="tm-mini-track-btn"
                              onClick={() => openArtistModal(artist, tr)}
                              title={`Escuchar ${tr.title}`}
                            >
                              <img src={tr.cover} alt="" width={28} height={28} />
                              <span>▶ {tr.title}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="tm-tags">
                      {artist.bookingServices.slice(0, 3).map((srv) => (
                        <span key={srv} className="tm-tag">
                          {srv}
                        </span>
                      ))}
                    </div>

                    <div className="tm-card-actions">
                      <button
                        type="button"
                        className="btn-accent"
                        style={{ flex: 1, justifyContent: 'center', minHeight: '42px', padding: '10px 16px' }}
                        onClick={() => openArtistModal(artist)}
                      >
                        <span>Abrir ficha &amp; repertorio</span>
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
                Si producís, grabás o masterizás con nosotros, armamos tu ficha técnica con repertorio reproducible, redes y contacto empresarial para shows y colaboraciones.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <AppLink href="/estudio#reservar" className="btn-accent">
                <span>Quiero mi perfil en El Vértice</span>
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </AppLink>
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <span>Instagram {STUDIO_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL DE FICHA COMPLETA ESTILO TRANSFERMARKT + PRESSKIT EPK */}
      {activeArtist && (
        <div
          className="tm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tm-modal-title"
          onClick={closeArtistModal}
        >
          <div className="tm-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="tm-modal-close"
              aria-label="Cerrar ficha"
              onClick={closeArtistModal}
            >
              ✕
            </button>

            <div className="tm-modal-grid">
              <div className="tm-modal-left">
                <img
                  src={activeArtist.image}
                  alt={activeArtist.stageName}
                  className="tm-modal-photo"
                />
                <div className="tm-modal-meta-box">
                  <div className="tm-meta-row">
                    <span>Estado</span>
                    <strong>{activeArtist.marketStatus}</strong>
                  </div>
                  <div className="tm-meta-row">
                    <span>Sencillos</span>
                    <strong>{activeArtist.singlesCount}</strong>
                  </div>
                  <div className="tm-meta-row">
                    <span>Repertorio</span>
                    <strong>{activeArtist.repertoireFormat}</strong>
                  </div>
                  <div className="tm-meta-row">
                    <span>Base</span>
                    <strong>{activeArtist.city}</strong>
                  </div>
                  <div className="tm-meta-row">
                    <span>Estudio</span>
                    <strong>El Vértice Estudio</strong>
                  </div>
                </div>

                {/* Redes Sociales y Mail Empresarial */}
                {activeArtist.socials && (
                  <div className="tm-socials-box">
                    <p className="tm-block-title" style={{ marginBottom: '8px' }}>
                      Redes &amp; Contacto Empresarial
                    </p>
                    <div className="tm-social-links">
                      {activeArtist.socials.youtube && (
                        <a
                          href={activeArtist.socials.youtube}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tm-social-btn"
                        >
                          YouTube ↗
                        </a>
                      )}
                      {activeArtist.socials.instagram && (
                        <a
                          href={activeArtist.socials.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tm-social-btn"
                        >
                          Instagram ↗
                        </a>
                      )}
                      {activeArtist.socials.spotify && (
                        <a
                          href={activeArtist.socials.spotify}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tm-social-btn"
                        >
                          Spotify ↗
                        </a>
                      )}
                      {activeArtist.socials.tiktok && (
                        <a
                          href={activeArtist.socials.tiktok}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tm-social-btn"
                        >
                          TikTok ↗
                        </a>
                      )}
                      {activeArtist.socials.businessEmail && (
                        <a
                          href={getContactHref(activeArtist)}
                          className="tm-social-btn tm-social-email"
                        >
                          ✉ {activeArtist.socials.businessEmail}
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="tm-modal-right">
                <p className="kicker" style={{ marginBottom: '8px' }}>
                  PRESENTACIÓN DE ARTISTA · {activeArtist.category.toUpperCase()}
                </p>
                <h2 id="tm-modal-title" className="head-lg" style={{ marginBottom: '6px' }}>
                  {activeArtist.stageName}
                </h2>
                <p style={{ margin: '0 0 16px', color: 'var(--acc)', fontSize: '0.92rem', fontWeight: 600 }}>
                  {activeArtist.primaryRole} · {activeArtist.secondaryRoles.join(' / ')}
                </p>

                <p style={{ margin: '0 0 22px', color: 'var(--lead)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                  {activeArtist.bio}
                </p>

                {/* REPERTORIO + REPRODUCTOR DIRECTO DE YOUTUBE */}
                {activeArtist.tracks && activeArtist.tracks.length > 0 && (
                  <div className="tm-section-block">
                    <h3 className="tm-block-title">
                      Repertorio &amp; Escucha Directa ({activeArtist.tracks.length} temas)
                    </h3>

                    {activeTrack && (
                      <div className="tm-player-box">
                        <div className="tm-player-frame">
                          <iframe
                            src={`https://www.youtube-nocookie.com/embed/${activeTrack.youtubeId}`}
                            title={`${activeArtist.stageName} — ${activeTrack.title}`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                        <div className="tm-player-bar">
                          <div>
                            <strong>{activeTrack.title}</strong>
                            <span>{activeTrack.role}</span>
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
                      {activeArtist.tracks.map((tr) => {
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
                              <span>{tr.role}</span>
                            </div>
                            <span className="tm-track-play">{isPlaying ? 'Reproduciendo' : '▶ Escuchar'}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Barras de atributos / scouting */}
                <div className="tm-section-block">
                  <h3 className="tm-block-title">Perfil de Scouting</h3>
                  <div className="tm-bars">
                    {activeArtist.attributes.map((attr) => (
                      <div key={attr.label} className="tm-bar-item">
                        <div className="tm-bar-head">
                          <span>{attr.label}</span>
                          <strong>{attr.score}</strong>
                        </div>
                        <div className="tm-bar-track">
                          <div className="tm-bar-fill" style={{ width: `${attr.score}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Discografía / Créditos en El Vértice */}
                <div className="tm-section-block">
                  <h3 className="tm-block-title">Trabajos en El Vértice Estudio</h3>
                  <ul className="tm-credits-list">
                    {activeArtist.verticeCredits.map((cr) => (
                      <li key={cr.title}>
                        <strong>{cr.title}</strong>
                        <span>{cr.work}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Disponible para */}
                <div className="tm-section-block">
                  <h3 className="tm-block-title">Disponible para Contrataciones / Booking</h3>
                  <div className="tm-tags">
                    {activeArtist.bookingServices.map((srv) => (
                      <span key={srv} className="tm-tag">
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
                  <a href={getContactHref(activeArtist)} className="btn-accent">
                    <span>Contacto Empresarial / Booking</span>
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                  <AppLink
                    href="/estudio#reservar"
                    className="btn-ghost"
                    onClick={closeArtistModal}
                  >
                    <span>Consultar vía El Vértice</span>
                  </AppLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
