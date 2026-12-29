import { useState } from 'react'
import { AppLink } from '@/router'
import { STUDIO_CONFIG } from '@/lib/studioConfig'

function toEmbedUrl(rawUrl: string | null): string | null {
  if (!rawUrl) return null
  try {
    const u = new URL(rawUrl)
    if (u.hostname.includes('youtube.com')) {
      if (u.pathname.startsWith('/embed/')) return rawUrl
      const v = u.searchParams.get('v')
      if (v) return `https://www.youtube.com/embed/${v}`
    }
    if (u.hostname === 'youtu.be') {
      const id = u.pathname.replace('/', '')
      if (id) return `https://www.youtube.com/embed/${id}`
    }
    if (u.hostname.includes('vimeo.com') && !u.hostname.includes('player.vimeo.com')) {
      const id = u.pathname.split('/').filter(Boolean)[0]
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`
    }
    return rawUrl
  } catch {
    return null
  }
}

export default function EstudioPage() {
  const capsules = STUDIO_CONFIG.capsules
  const [stageFilter, setStageFilter] = useState<string>('Todas')
  const [openVideoId, setOpenVideoId] = useState<string | null>(null)

  const [selectedService, setSelectedService] = useState<string>(STUDIO_CONFIG.services[1].title)
  const [checkedStems, setCheckedStems] = useState<string[]>([])
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const stages = ['Todas', 'Fundamentos', 'Mezcla', 'Mastering']
  const visibleCapsules =
    stageFilter === 'Todas'
      ? capsules
      : capsules.filter((c) => c.roadmap_stage.toLowerCase() === stageFilter.toLowerCase())

  const handleChooseService = (title: string) => {
    setSelectedService(title)
    document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleStemCheck = (id: string) => {
    setCheckedStems((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const buildWhatsAppLink = (text: string) => {
    const cleanPhone = STUDIO_CONFIG.whatsappNumber.replace(/[^\d]/g, '')
    const encoded = encodeURIComponent(
      `Hola ${STUDIO_CONFIG.producerShortName}, te escribo desde la web:\n\n${text}`
    )
    return cleanPhone ? `https://wa.me/${cleanPhone}?text=${encoded}` : `https://wa.me/?text=${encoded}`
  }

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const service = ((formData.get('service') as string) || selectedService).trim()
    const name = ((formData.get('name') as string) || '').trim()
    const contact = ((formData.get('contact') as string) || '').trim()
    const preferredTime = ((formData.get('preferred_time') as string) || '').trim()
    const demoUrl = ((formData.get('demo_url') as string) || '').trim()
    const message = ((formData.get('message') as string) || '').trim()

    const summary = [
      `[${service}]`,
      `Nombre / Proyecto: ${name}`,
      `Contacto: ${contact}`,
      preferredTime ? `Disponibilidad: ${preferredTime}` : null,
      demoUrl ? `Maqueta / Referencia: ${demoUrl}` : null,
      `Detalle: ${message}`,
    ]
      .filter(Boolean)
      .join('\n')

    setPreparedSummary(summary)
    setCopied(false)

    if (STUDIO_CONFIG.whatsappNumber) {
      window.open(buildWhatsAppLink(summary), '_blank', 'noopener,noreferrer')
    }
  }

  const handleCopySummary = async () => {
    if (!preparedSummary) return
    try {
      await navigator.clipboard.writeText(preparedSummary)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Silencioso
    }
  }

  return (
    <main>
      {/* CABECERA EDITORIAL */}
      <section className="pad-sm" style={{ borderBottom: '1px solid var(--line)' }}>
        <div className="wrap">
          <p className="kicker">ESTUDIO DE {STUDIO_CONFIG.producerName} · SERVICIOS &amp; FORMACIÓN</p>
          <h1 className="head-lg" style={{ maxWidth: '18ch', marginBottom: '18px' }}>
            Trabajá tu música en un estudio <em className="ttl-em">de verdad.</em>
          </h1>
          <p className="lead">{STUDIO_CONFIG.producerBio}</p>
        </div>
      </section>

      {/* 1. SERVICIOS DEL ESTUDIO (Tarjetas .tiers inspiradas en Wannaclap) */}
      <section id="servicios" className="pad-sm" aria-labelledby="servicios-heading">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kicker">01 · MODALIDADES DE TRABAJO</p>
              <h2 id="servicios-heading" className="head-lg">
                Formá parte del <em className="ttl-em">sonido.</em>
              </h2>
            </div>
            <p className="lead" style={{ maxWidth: '40ch', fontSize: '0.96rem' }}>
              Elegí entre grabar presencialmente con músicos, encargar la mezcla y el mastering final o tener una sesión 1 a 1 con {STUDIO_CONFIG.producerShortName}.
            </p>
          </div>

          <div className="tiers-grid">
            {STUDIO_CONFIG.services.map((srv) => {
              const isSelected = selectedService === srv.title
              return (
                <article
                  key={srv.id}
                  className={`tier-card ${srv.featured || isSelected ? 'featured' : ''}`}
                >
                  <div>
                    <div className="cell-index" style={{ marginBottom: '12px' }}>
                      {srv.badge}
                    </div>
                    <h3 className="tier-title">{srv.title}</h3>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--gray)', lineHeight: 1.6 }}>
                      {srv.summary}
                    </p>
                    <ul className="tier-list">
                      {srv.deliverables.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChooseService(srv.title)}
                    className={srv.featured || isSelected ? 'btn-accent' : 'btn-ghost'}
                    style={{ width: '100%' }}
                  >
                    <span>{srv.ctaLabel}</span>
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                </article>
              )
            })}
          </div>

          {/* Checklist desplegable de exportación de Stems */}
          <div className="surface-card" style={{ padding: '0.4rem 1.5rem 1.25rem', marginTop: '20px' }}>
            <details className="tech-disclosure" style={{ borderTop: 'none', marginTop: 0 }}>
              <summary>
                Protocolo del estudio: Cómo preparar tus pistas antes de enviarlas a {STUDIO_CONFIG.producerShortName}
              </summary>
              <div style={{ paddingTop: '1.1rem', display: 'grid', gap: '0.6rem' }}>
                <p style={{ margin: '0 0 0.35rem', fontSize: '0.88rem', color: 'var(--gray)' }}>
                  Verificá estos 5 puntos antes de enviar tu carpeta por Drive o WeTransfer para aprovechar al máximo el tiempo de estudio:
                </p>
                {STUDIO_CONFIG.stemChecklist.map((item) => {
                  const checked = checkedStems.includes(item.id)
                  return (
                    <div
                      key={item.id}
                      className="surface-subtle"
                      style={{
                        padding: '0.8rem 1rem',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.8rem',
                      }}
                    >
                      <input
                        id={`stem-${item.id}`}
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleStemCheck(item.id)}
                        style={{
                          marginTop: '0.25rem',
                          width: '18px',
                          height: '18px',
                          accentColor: 'var(--acc)',
                          flexShrink: 0,
                        }}
                      />
                      <label htmlFor={`stem-${item.id}`} style={{ cursor: 'pointer', fontSize: '0.88rem' }}>
                        <strong style={{ display: 'block', color: 'var(--white)' }}>{item.title}</strong>
                        <span style={{ color: 'var(--gray)' }}>{item.detail}</span>
                      </label>
                    </div>
                  )
                })}
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* 2. CÁPSULAS EN VIDEO (Grilla Hairline Editorial) */}
      <section
        id="capsulas"
        className="pad-sm"
        aria-labelledby="capsulas-heading"
        style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}
      >
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kicker">02 · CÁPSULAS &amp; CRITERIO DE ESTUDIO</p>
              <h2 id="capsulas-heading" className="head-lg">
                Clases cortas desde el <em className="ttl-em">control room.</em>
              </h2>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }} role="group" aria-label="Filtrar cápsulas por etapa">
              {stages.map((st) => {
                const active = stageFilter === st
                return (
                  <button
                    key={st}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStageFilter(st)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 'var(--radius-xs)',
                      border: `1px solid ${active ? 'var(--acc)' : 'var(--line-2)'}`,
                      background: active ? 'var(--acc-soft)' : 'transparent',
                      color: active ? 'var(--white)' : 'var(--gray)',
                      fontSize: '11px',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    {st}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="hairline-grid">
            {visibleCapsules.map((cap, idx) => {
              const embedUrl = toEmbedUrl(cap.video_url)
              const isOpen = openVideoId === cap.id

              return (
                <article key={cap.id} className="hairline-cell">
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '14px',
                      }}
                    >
                      <span className="cell-index">
                        0{idx + 1} · {cap.roadmap_stage.toUpperCase()}
                      </span>
                      {!embedUrl && (
                        <span
                          style={{
                            fontSize: '10px',
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            color: 'var(--gray-2)',
                          }}
                        >
                          Próximamente
                        </span>
                      )}
                    </div>

                    <h3>{cap.title}</h3>
                    <p>{cap.description}</p>
                  </div>

                  {isOpen && embedUrl ? (
                    <div
                      style={{
                        width: '100%',
                        aspectRatio: '16 / 9',
                        borderRadius: 'var(--radius-xs)',
                        overflow: 'hidden',
                        border: '1px solid var(--line)',
                        background: '#000',
                      }}
                    >
                      <iframe
                        src={embedUrl}
                        title={cap.title}
                        style={{ width: '100%', height: '100%', border: 0 }}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : embedUrl ? (
                    <button
                      type="button"
                      onClick={() => setOpenVideoId(cap.id)}
                      className="btn-ghost"
                      style={{ width: '100%' }}
                    >
                      ▶ Reproducir cápsula
                    </button>
                  ) : (
                    <AppLink
                      href="/cadena"
                      className="nav-link"
                      style={{ paddingLeft: 0, color: 'var(--acc)', alignSelf: 'flex-start' }}
                    >
                      Ver en la Cadena Interactiva →
                    </AppLink>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. FORMULARIO EDITORIAL DE PRESUPUESTO / RESERVA */}
      <section id="reservar" className="pad" aria-labelledby="reservar-heading">
        <div className="wrap">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'clamp(32px, 5vw, 64px)',
              alignItems: 'start',
            }}
          >
            <div>
              <p className="kicker">03 · CONTACTO &amp; RESERVAS</p>
              <h2 id="reservar-heading" className="head-lg" style={{ marginBottom: '18px' }}>
                Pedí presupuesto o agendá tu <em className="ttl-em">sesión.</em>
              </h2>
              <p className="lead" style={{ fontSize: '0.98rem', marginBottom: '24px' }}>
                Completá los datos básicos de tu proyecto para enviarle la ficha ordenada directo a {STUDIO_CONFIG.producerShortName} por WhatsApp o coordinar fecha en el estudio.
              </p>

              {STUDIO_CONFIG.calendlyUrl && (
                <div className="surface-card" style={{ padding: '20px' }}>
                  <p style={{ margin: '0 0 12px', fontSize: '0.9rem', color: 'var(--lead)' }}>
                    Agenda directa de sesiones 1 a 1 con {STUDIO_CONFIG.producerShortName}:
                  </p>
                  <a
                    href={STUDIO_CONFIG.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent"
                  >
                    <span>Ver horarios en Calendly</span>
                    <span className="btn-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              )}
            </div>

            <div className="surface-card" style={{ padding: 'clamp(24px, 3.5vw, 38px)' }}>
              {preparedSummary && (
                <div
                  role="status"
                  style={{
                    padding: '18px',
                    marginBottom: '24px',
                    borderRadius: 'var(--radius-xs)',
                    background: 'var(--ok-soft)',
                    border: '1px solid rgba(52, 211, 153, 0.35)',
                    fontSize: '0.88rem',
                    display: 'grid',
                    gap: '12px',
                  }}
                >
                  <p style={{ margin: 0, color: '#a7f3d0', fontWeight: 600 }}>
                    Ficha lista para enviar al estudio:
                  </p>
                  <pre
                    style={{
                      margin: 0,
                      padding: '12px',
                      borderRadius: 'var(--radius-xs)',
                      background: 'rgba(11, 11, 15, 0.72)',
                      color: 'var(--white)',
                      fontFamily: 'inherit',
                      fontSize: '0.84rem',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {preparedSummary}
                  </pre>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    <a
                      href={buildWhatsAppLink(preparedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      Abrir en WhatsApp ↗
                    </a>
                    <button type="button" onClick={handleCopySummary} className="btn-ghost">
                      {copied ? '✓ Copiado' : 'Copiar texto'}
                    </button>
                  </div>
                </div>
              )}

              <form onSubmit={handleBookingSubmit} style={{ display: 'grid', gap: '18px' }}>
                <fieldset style={{ border: 0, margin: 0, padding: 0, display: 'grid', gap: '8px' }}>
                  <legend className="field-label" style={{ marginBottom: '4px' }}>
                    Servicio o sesión *
                  </legend>
                  <div style={{ display: 'grid', gap: '8px' }}>
                    {STUDIO_CONFIG.services.map((srv) => (
                      <label
                        key={srv.id}
                        htmlFor={`srv-radio-${srv.id}`}
                        className="surface-subtle"
                        style={{
                          padding: '11px 14px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          cursor: 'pointer',
                          borderColor:
                            selectedService === srv.title ? 'var(--acc-border)' : undefined,
                        }}
                      >
                        <input
                          id={`srv-radio-${srv.id}`}
                          type="radio"
                          name="service"
                          value={srv.title}
                          checked={selectedService === srv.title}
                          onChange={() => setSelectedService(srv.title)}
                          style={{ accentColor: 'var(--acc)' }}
                        />
                        <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{srv.title}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
                  <div className="field-group">
                    <label htmlFor="bk-name" className="field-label">
                      Artista / Banda / Nombre *
                    </label>
                    <input
                      id="bk-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Tu nombre o proyecto"
                      className="field-input"
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="bk-contact" className="field-label">
                      WhatsApp o Instagram *
                    </label>
                    <input
                      id="bk-contact"
                      name="contact"
                      type="text"
                      required
                      autoComplete="tel"
                      placeholder="+54 9 ... / @usuario"
                      className="field-input"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
                  <div className="field-group">
                    <label htmlFor="bk-time" className="field-label">
                      Fechas u horarios estimados
                    </label>
                    <input
                      id="bk-time"
                      name="preferred_time"
                      type="text"
                      placeholder="Ej: Semana próxima por la tarde"
                      className="field-input"
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="bk-demo" className="field-label">
                      Link a maqueta o referencia
                    </label>
                    <input
                      id="bk-demo"
                      name="demo_url"
                      type="url"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      placeholder="https://drive.google.com/..."
                      className="field-input"
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="bk-message" className="field-label">
                    Contanos sobre el proyecto *
                  </label>
                  <textarea
                    id="bk-message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Cantidad de temas, instrumentos a grabar, referencias sonoras o qué te gustaría trabajar con Pato..."
                    className="field-input"
                  />
                </div>

                <button type="submit" className="btn-accent" style={{ width: '100%' }}>
                  <span>Enviar consulta al estudio</span>
                  <span className="btn-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
