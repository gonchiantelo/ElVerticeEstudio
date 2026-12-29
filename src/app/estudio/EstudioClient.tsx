'use client'

import { useState } from 'react'
import Link from 'next/link'
import { STUDIO_CONFIG } from '@/lib/studioConfig'
import { submitStudioBooking, type BookingActionResult } from './actions'

export type CapsuleItem = {
  id: string
  title: string
  description: string | null
  video_url: string | null
  roadmap_stage: string | null
  isSample?: boolean
}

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

export default function EstudioClient({
  capsules,
  initialUser,
}: {
  capsules: CapsuleItem[]
  initialUser: { isLogged: boolean; name: string; email: string; phone: string }
}) {
  const [stageFilter, setStageFilter] = useState<string>('Todas')
  const [openVideoId, setOpenVideoId] = useState<string | null>(null)

  const [selectedService, setSelectedService] = useState<string>(STUDIO_CONFIG.services[0].title)
  const [checkedStems, setCheckedStems] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<BookingActionResult | null>(null)

  const stages = ['Todas', 'Fundamentos', 'Mezcla', 'Mastering']
  const visibleCapsules =
    stageFilter === 'Todas'
      ? capsules
      : capsules.filter(
          (c) => (c.roadmap_stage || '').toLowerCase() === stageFilter.toLowerCase()
        )

  const handleChooseService = (title: string) => {
    setSelectedService(title)
    document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleStemCheck = (id: string) => {
    setCheckedStems((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const handleBookingSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setResult(null)

    const formData = new FormData(e.currentTarget)
    const res = await submitStudioBooking(formData)
    setResult(res)
    setSubmitting(false)

    if (res.ok && res.savedInDb) {
      e.currentTarget.reset()
    }
  }

  const buildWhatsAppLink = (text: string) => {
    const cleanPhone = STUDIO_CONFIG.whatsappNumber.replace(/[^\d]/g, '')
    const encoded = encodeURIComponent(`Hola ${STUDIO_CONFIG.producerShortName}, te escribo desde la web:\n\n${text}`)
    return cleanPhone ? `https://wa.me/${cleanPhone}?text=${encoded}` : `https://wa.me/?text=${encoded}`
  }

  return (
    <main className="container-clean" style={{ paddingBlock: '2.5rem' }}>
      {/* Encabezado Estudio + Pato */}
      <header style={{ marginBottom: '2.75rem', maxWidth: '720px' }}>
        <p
          style={{
            margin: '0 0 0.35rem',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
          }}
        >
          {STUDIO_CONFIG.studioTitle}
        </p>
        <h1
          style={{
            fontSize: 'clamp(1.8rem, 3.6vw, 2.45rem)',
            fontWeight: 850,
            letterSpacing: '-0.025em',
            lineHeight: 1.15,
            margin: '0 0 0.75rem',
          }}
        >
          Aprendé con cápsulas reales o trabajá tu sonido en el estudio con {STUDIO_CONFIG.producerShortName}
        </h1>
        <p style={{ margin: 0, color: 'var(--text-2)', fontSize: '0.98rem' }}>
          {STUDIO_CONFIG.producerBio}
        </p>
      </header>

      {/* ═══════════════ 1. CÁPSULAS EN VIDEO ═══════════════ */}
      <section id="capsulas" aria-labelledby="capsulas-heading" style={{ marginBottom: '3.5rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '1.25rem',
          }}
        >
          <div>
            <h2 id="capsulas-heading" style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 0.2rem' }}>
              Cápsulas y Clases en Video
            </h2>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-2)' }}>
              Explicaciones cortas y al grano para escuchar cómo trabaja cada herramienta sobre audio real.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }} role="group" aria-label="Filtrar por etapa">
            {stages.map((st) => {
              const active = stageFilter === st
              return (
                <button
                  key={st}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setStageFilter(st)}
                  style={{
                    padding: '0.35rem 0.8rem',
                    borderRadius: '999px',
                    border: `1px solid ${active ? 'var(--border-strong)' : 'var(--border)'}`,
                    background: active ? 'var(--bg-2)' : 'transparent',
                    color: active ? 'var(--text-1)' : 'var(--text-2)',
                    fontSize: '0.8rem',
                    fontWeight: active ? 650 : 500,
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

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.1rem',
          }}
        >
          {visibleCapsules.map((cap) => {
            const embedUrl = toEmbedUrl(cap.video_url)
            const isOpen = openVideoId === cap.id

            return (
              <article
                key={cap.id}
                className="surface-card"
                style={{
                  padding: '1.35rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.55rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--accent)',
                      }}
                    >
                      {cap.roadmap_stage || 'Fundamentos'}
                    </span>
                    {cap.isSample && (
                      <span
                        style={{
                          fontSize: '0.7rem',
                          color: 'var(--text-3)',
                          padding: '0.1rem 0.5rem',
                          borderRadius: '999px',
                          border: '1px solid var(--border)',
                        }}
                      >
                        Próximamente en video
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontSize: '1.1rem', fontWeight: 750, margin: '0 0 0.45rem' }}>
                    {cap.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-2)' }}>
                    {cap.description || 'Clase práctica paso a paso.'}
                  </p>
                </div>

                {isOpen && embedUrl ? (
                  <div
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 9',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      border: '1px solid var(--border)',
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
                    ▶ Ver cápsula ahora
                  </button>
                ) : (
                  <Link href="/cadena" className="btn-ghost" style={{ width: '100%', fontSize: '0.84rem' }}>
                    Repasar este tema en la Cadena Interactiva →
                  </Link>
                )}
              </article>
            )
          })}
        </div>
      </section>

      {/* ═══════════════ 2. SERVICIOS DEL ESTUDIO DE PATO ═══════════════ */}
      <section id="servicios" aria-labelledby="servicios-heading" style={{ marginBottom: '2.75rem' }}>
        <div style={{ marginBottom: '1.25rem' }}>
          <h2 id="servicios-heading" style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 0.25rem' }}>
            Servicios del Estudio de {STUDIO_CONFIG.producerName}
          </h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-2)' }}>
            Elegí cómo querés avanzar: aprender trabajando en vivo sobre tu proyecto o delegar la mezcla y el mastering final en el estudio.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.1rem',
          }}
        >
          {STUDIO_CONFIG.services.map((srv) => {
            const isActive = selectedService === srv.title
            return (
              <article
                key={srv.id}
                className="surface-card"
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                  borderColor: isActive ? 'var(--accent-border)' : undefined,
                }}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: '#ddd6fe',
                      background: 'var(--accent-soft)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '999px',
                      marginBottom: '0.65rem',
                    }}
                  >
                    {srv.badge}
                  </span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.5rem' }}>
                    {srv.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-2)', margin: '0 0 1rem' }}>
                    {srv.summary}
                  </p>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: '1.1rem',
                      display: 'grid',
                      gap: '0.35rem',
                      fontSize: '0.84rem',
                      color: 'var(--text-1)',
                    }}
                  >
                    {srv.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleChooseService(srv.title)}
                  className={isActive ? 'btn-accent' : 'btn-ghost'}
                  style={{ width: '100%' }}
                >
                  {srv.ctaLabel}
                </button>
              </article>
            )
          })}
        </div>

        {/* Herramienta útil de estudio sin ruido visual: Checklist para entregar pistas a Pato */}
        <div className="surface-card" style={{ padding: '0.5rem 1.35rem 1.25rem', marginTop: '1.25rem' }}>
          <details className="tech-disclosure" style={{ borderTop: 'none', marginTop: 0 }}>
            <summary>
              Guía rápida del estudio: ¿Cómo exportar bien tus pistas antes de mandarlas a {STUDIO_CONFIG.producerShortName}?
            </summary>
            <div style={{ paddingTop: '1rem', display: 'grid', gap: '0.6rem' }}>
              <p style={{ margin: '0 0 0.35rem', fontSize: '0.86rem', color: 'var(--text-2)' }}>
                Tildá cada punto antes de subir tu carpeta a Drive o WeTransfer para ahorrar tiempo en la sesión y asegurar la máxima calidad:
              </p>
              {STUDIO_CONFIG.stemChecklist.map((item) => {
                const checked = checkedStems.includes(item.id)
                return (
                  <div
                    key={item.id}
                    className="surface-subtle"
                    style={{
                      padding: '0.75rem 0.95rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.75rem',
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
                        accentColor: 'var(--accent)',
                        flexShrink: 0,
                      }}
                    />
                    <label htmlFor={`stem-${item.id}`} style={{ cursor: 'pointer', fontSize: '0.86rem' }}>
                      <strong style={{ display: 'block', color: 'var(--text-1)' }}>{item.title}</strong>
                      <span style={{ color: 'var(--text-2)' }}>{item.detail}</span>
                    </label>
                  </div>
                )
              })}
            </div>
          </details>
        </div>
      </section>

      {/* ═══════════════ 3. FORMULARIO LIMPIO DE RESERVA / CONSULTA ═══════════════ */}
      <section id="reservar" aria-labelledby="reservar-heading">
        <div className="surface-card" style={{ padding: 'clamp(1.5rem, 3.5vw, 2.25rem)', maxWidth: '720px' }}>
          <h2 id="reservar-heading" style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 0.35rem' }}>
            Reservar sesión o enviar consulta al estudio
          </h2>
          <p style={{ margin: '0 0 1.5rem', fontSize: '0.9rem', color: 'var(--text-2)' }}>
            Contale a {STUDIO_CONFIG.producerShortName} en qué estás trabajando. Si tenés una maqueta o idea grabada, podés pegar el link para que la escuche antes.
          </p>

          {STUDIO_CONFIG.calendlyUrl && (
            <div
              className="surface-subtle"
              style={{
                padding: '0.9rem 1.1rem',
                marginBottom: '1.35rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <span style={{ fontSize: '0.88rem', color: 'var(--text-1)' }}>
                ¿Preferís elegir día y horario directo en la agenda online de {STUDIO_CONFIG.producerShortName}?
              </span>
              <a
                href={STUDIO_CONFIG.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent"
                style={{ minHeight: '38px', padding: '0.45rem 0.95rem', fontSize: '0.84rem' }}
              >
                Abrir agenda online ↗
              </a>
            </div>
          )}

          {result && (
            <div
              role="status"
              style={{
                padding: '1rem 1.15rem',
                marginBottom: '1.35rem',
                borderRadius: 'var(--radius-md)',
                background: result.ok ? 'var(--ok-soft)' : 'rgba(248, 113, 113, 0.1)',
                border: `1px solid ${
                  result.ok ? 'rgba(52, 211, 153, 0.35)' : 'rgba(248, 113, 113, 0.3)'
                }`,
                fontSize: '0.88rem',
              }}
            >
              {!result.ok ? (
                <p style={{ margin: 0, color: '#fca5a5' }}>{result.error}</p>
              ) : result.savedInDb ? (
                <div style={{ display: 'grid', gap: '0.65rem' }}>
                  <p style={{ margin: 0, color: '#a7f3d0', fontWeight: 600 }}>
                    ¡Solicitud registrada en el panel de {STUDIO_CONFIG.producerShortName}! Podés seguir su estado desde{' '}
                    <Link href="/perfil" style={{ textDecoration: 'underline' }}>
                      Mi cuenta
                    </Link>
                    .
                  </p>
                  {STUDIO_CONFIG.whatsappNumber && result.summaryText && (
                    <div>
                      <a
                        href={buildWhatsAppLink(result.summaryText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost"
                        style={{ minHeight: '38px', fontSize: '0.82rem' }}
                      >
                        Enviar copia inmediata por WhatsApp ↗
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ display: 'grid', gap: '0.7rem' }}>
                  <p style={{ margin: 0, color: '#f3f5fb' }}>
                    Tu resumen está listo. Envialo en un clic por WhatsApp al estudio o{' '}
                    <Link href="/login?next=/estudio%23reservar" style={{ color: '#ddd6fe', fontWeight: 600 }}>
                      iniciá sesión gratis
                    </Link>{' '}
                    para guardarlo también en el panel web de {STUDIO_CONFIG.producerShortName}:
                  </p>
                  {result.summaryText && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                      <a
                        href={buildWhatsAppLink(result.summaryText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        style={{ fontSize: '0.85rem' }}
                      >
                        Enviar directo por WhatsApp a {STUDIO_CONFIG.producerShortName} ↗
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <form onSubmit={handleBookingSubmit} style={{ display: 'grid', gap: '1.15rem' }}>
            <fieldset style={{ border: 0, margin: 0, padding: 0, display: 'grid', gap: '0.5rem' }}>
              <legend className="field-label" style={{ marginBottom: '0.25rem' }}>
                ¿Qué te gustaría trabajar? *
              </legend>
              <div style={{ display: 'grid', gap: '0.45rem' }}>
                {STUDIO_CONFIG.services.map((srv) => (
                  <label
                    key={srv.id}
                    htmlFor={`srv-radio-${srv.id}`}
                    className="surface-subtle"
                    style={{
                      padding: '0.65rem 0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      cursor: 'pointer',
                      borderColor: selectedService === srv.title ? 'var(--accent-border)' : undefined,
                    }}
                  >
                    <input
                      id={`srv-radio-${srv.id}`}
                      type="radio"
                      name="service"
                      value={srv.title}
                      checked={selectedService === srv.title}
                      onChange={() => setSelectedService(srv.title)}
                      style={{ accentColor: 'var(--accent)' }}
                    />
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{srv.title}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div className="field-group">
                <label htmlFor="bk-name" className="field-label">
                  Tu nombre o proyecto *
                </label>
                <input
                  id="bk-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  defaultValue={initialUser.name}
                  placeholder="Ej: Gonza"
                  className="field-input"
                />
              </div>

              <div className="field-group">
                <label htmlFor="bk-contact" className="field-label">
                  WhatsApp o Email de contacto *
                </label>
                <input
                  id="bk-contact"
                  name="contact"
                  type="text"
                  required
                  autoComplete="tel"
                  defaultValue={initialUser.phone || initialUser.email}
                  placeholder="Ej: +54 9 11 ... o tu@email.com"
                  className="field-input"
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div className="field-group">
                <label htmlFor="bk-time" className="field-label">
                  Días u horarios que te quedan cómodos (opcional)
                </label>
                <input
                  id="bk-time"
                  name="preferred_time"
                  type="text"
                  placeholder="Ej: Martes o jueves después de las 18 hs"
                  className="field-input"
                />
              </div>

              <div className="field-group">
                <label htmlFor="bk-demo" className="field-label">
                  Link a tu maqueta o referencia (opcional)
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
                Contanos brevemente sobre tu canción o tus dudas *
              </label>
              <textarea
                id="bk-message"
                name="message"
                required
                rows={4}
                placeholder="Ej: Grabé las voces de un tema urbano en casa, entiendo la idea general de la cadena pero quiero revisarla 1 a 1 o que Pato haga el máster final..."
                className="field-input"
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
              <button type="submit" disabled={submitting} className="btn-primary">
                {submitting ? 'Enviando...' : `Enviar solicitud a ${STUDIO_CONFIG.producerShortName}`}
              </button>
              {!initialUser.isLogged && (
                <span style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>
                  ¿Querés guardar el seguimiento en la web?{' '}
                  <Link href="/login?next=/estudio%23reservar" style={{ color: '#ddd6fe' }}>
                    Iniciá sesión antes
                  </Link>
                </span>
              )}
            </div>
          </form>
        </div>
      </section>
    </main>
  )
}
