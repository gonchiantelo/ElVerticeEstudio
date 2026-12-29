'use client'

import { useState, useTransition } from 'react'
import {
  createClass,
  deleteClass,
  toggleClassPublished,
  updateBookingStatus,
} from './actions'
import { STUDIO_CONFIG } from '@/lib/studioConfig'

export type AdminBooking = {
  id: string
  student_id: string | null
  scheduled_at: string | null
  status: string
  notes: string | null
}

export type AdminClass = {
  id: string
  title: string
  description: string | null
  video_url: string | null
  roadmap_stage: string | null
  order: number | null
  is_published: boolean | null
}

export default function AdminClient({
  bookings,
  classes,
}: {
  bookings: AdminBooking[]
  classes: AdminClass[]
}) {
  const [tab, setTab] = useState<'solicitudes' | 'capsulas'>('solicitudes')
  const [formMsg, setFormMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)
  const [isPending, startTransition] = useTransition()

  const handleCreateClass = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    setFormMsg(null)

    startTransition(async () => {
      const res = await createClass(formData)
      if (res.error) {
        setFormMsg({ type: 'err', text: res.error })
      } else {
        setFormMsg({ type: 'ok', text: 'Cápsula publicada y visible en /estudio.' })
        form.reset()
      }
    })
  }

  const handleStatus = (id: string, status: 'pending' | 'confirmed' | 'canceled', studentId: string | null) => {
    startTransition(async () => {
      await updateBookingStatus(id, status, studentId)
    })
  }

  const handleToggleClass = (id: string, current: boolean | null) => {
    startTransition(async () => {
      await toggleClassPublished(id, !current)
    })
  }

  const handleDeleteClass = (id: string) => {
    startTransition(async () => {
      await deleteClass(id)
    })
  }

  const pendingCount = bookings.filter((b) => b.status === 'pending').length

  return (
    <main className="container-clean" style={{ paddingBlock: '2.5rem' }}>
      <header style={{ marginBottom: '2rem' }}>
        <p
          style={{
            margin: '0 0 0.3rem',
            fontSize: '0.76rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
          }}
        >
          Panel del Estudio
        </p>
        <h1 style={{ fontSize: '1.9rem', fontWeight: 850, margin: '0 0 0.35rem' }}>
          Gestión de {STUDIO_CONFIG.producerName}
        </h1>
        <p style={{ margin: 0, color: 'var(--text-2)', fontSize: '0.92rem' }}>
          Administrá las solicitudes de sesiones o mezclas recibidas y publicá nuevas cápsulas en video sin tocar código.
        </p>
      </header>

      {/* Selector de sección */}
      <div
        role="tablist"
        aria-label="Secciones del panel"
        style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.75rem', flexWrap: 'wrap' }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'solicitudes'}
          onClick={() => setTab('solicitudes')}
          className={tab === 'solicitudes' ? 'btn-accent' : 'btn-ghost'}
        >
          Solicitudes del Estudio ({bookings.length}
          {pendingCount > 0 ? ` · ${pendingCount} nuevas` : ''})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'capsulas'}
          onClick={() => setTab('capsulas')}
          className={tab === 'capsulas' ? 'btn-accent' : 'btn-ghost'}
        >
          Cápsulas en Video ({classes.length})
        </button>
      </div>

      {/* ═══════════════ PESTAÑA 1: SOLICITUDES Y SESIONES ═══════════════ */}
      {tab === 'solicitudes' && (
        <section aria-label="Solicitudes de sesiones y servicios de estudio">
          {bookings.length === 0 ? (
            <div className="surface-card" style={{ padding: '2rem' }}>
              <p style={{ margin: 0, color: 'var(--text-2)', fontSize: '0.95rem' }}>
                Todavía no hay solicitudes registradas en la base de datos. Cuando un usuario envíe una consulta o reserva en <strong>/estudio</strong>, aparecerá acá lista para confirmar.
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '1rem' }}>
              {bookings.map((b) => {
                const statusColor =
                  b.status === 'confirmed'
                    ? 'var(--ok)'
                    : b.status === 'canceled'
                    ? 'var(--danger)'
                    : 'var(--warn)'
                const statusLabel =
                  b.status === 'confirmed'
                    ? 'Confirmada'
                    : b.status === 'canceled'
                    ? 'Archivada'
                    : 'Pendiente'

                return (
                  <article key={b.id} className="surface-card" style={{ padding: '1.35rem 1.5rem' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '0.75rem',
                        marginBottom: '0.75rem',
                      }}
                    >
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>
                        {b.scheduled_at
                          ? new Date(b.scheduled_at).toLocaleDateString('es-ES', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })
                          : 'Sin fecha'}
                      </span>

                      <span
                        style={{
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          color: statusColor,
                          padding: '0.2rem 0.65rem',
                          borderRadius: '999px',
                          border: `1px solid ${statusColor}`,
                        }}
                      >
                        {statusLabel}
                      </span>
                    </div>

                    <pre
                      style={{
                        margin: '0 0 1rem',
                        fontFamily: 'inherit',
                        fontSize: '0.9rem',
                        color: 'var(--text-1)',
                        whiteSpace: 'pre-wrap',
                        lineHeight: 1.55,
                      }}
                    >
                      {b.notes || 'Sin detalle adjunto'}
                    </pre>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {b.status !== 'confirmed' && (
                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() => handleStatus(b.id, 'confirmed', b.student_id)}
                          className="btn-primary"
                          style={{ minHeight: '38px', padding: '0.4rem 0.9rem', fontSize: '0.82rem' }}
                        >
                          ✓ Confirmar sesión
                        </button>
                      )}
                      {b.status !== 'canceled' && (
                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() => handleStatus(b.id, 'canceled', b.student_id)}
                          className="btn-ghost"
                          style={{ minHeight: '38px', padding: '0.4rem 0.9rem', fontSize: '0.82rem' }}
                        >
                          Archivar
                        </button>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>
      )}

      {/* ═══════════════ PESTAÑA 2: CÁPSULAS EN VIDEO ═══════════════ */}
      {tab === 'capsulas' && (
        <section
          aria-label="Gestión de cápsulas en video"
          style={{ display: 'grid', gap: '2rem' }}
        >
          <div className="surface-card" style={{ padding: '1.75rem', maxWidth: '680px' }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 1.1rem' }}>
              Publicar nueva cápsula en video
            </h2>

            {formMsg && (
              <div
                role="status"
                style={{
                  padding: '0.75rem 1rem',
                  marginBottom: '1.15rem',
                  borderRadius: 'var(--radius-md)',
                  background:
                    formMsg.type === 'ok' ? 'var(--ok-soft)' : 'rgba(248, 113, 113, 0.1)',
                  border: `1px solid ${
                    formMsg.type === 'ok'
                      ? 'rgba(52, 211, 153, 0.35)'
                      : 'rgba(248, 113, 113, 0.3)'
                  }`,
                  color: formMsg.type === 'ok' ? '#a7f3d0' : '#fca5a5',
                  fontSize: '0.86rem',
                }}
              >
                {formMsg.text}
              </div>
            )}

            <form onSubmit={handleCreateClass} style={{ display: 'grid', gap: '1rem' }}>
              <div className="field-group">
                <label htmlFor="adm-title" className="field-label">
                  Título de la cápsula *
                </label>
                <input
                  id="adm-title"
                  name="title"
                  type="text"
                  required
                  placeholder="Ej: Cómo uso el Glue Compressor en el Máster"
                  className="field-input"
                />
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '1rem',
                }}
              >
                <div className="field-group">
                  <label htmlFor="adm-stage" className="field-label">
                    Etapa
                  </label>
                  <select id="adm-stage" name="roadmap_stage" className="field-input">
                    <option value="Fundamentos">Fundamentos</option>
                    <option value="Mezcla">Mezcla</option>
                    <option value="Mastering">Mastering</option>
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="adm-order" className="field-label">
                    Orden de aparición
                  </label>
                  <input
                    id="adm-order"
                    name="order"
                    type="number"
                    defaultValue={classes.length + 1}
                    className="field-input"
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="adm-video" className="field-label">
                  Link de YouTube (puede ser Oculto) o Vimeo
                </label>
                <input
                  id="adm-video"
                  name="video_url"
                  type="url"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder="https://www.youtube.com/watch?v=... o https://vimeo.com/..."
                  className="field-input"
                />
              </div>

              <div className="field-group">
                <label htmlFor="adm-desc" className="field-label">
                  Descripción corta
                </label>
                <textarea
                  id="adm-desc"
                  name="description"
                  rows={3}
                  placeholder="En 2 líneas: qué va a aprender o escuchar quien mire este video."
                  className="field-input"
                />
              </div>

              <div>
                <button type="submit" disabled={isPending} className="btn-primary">
                  {isPending ? 'Guardando...' : 'Publicar cápsula'}
                </button>
              </div>
            </form>
          </div>

          {/* Lista de cápsulas cargadas */}
          <div>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.85rem' }}>
              Cápsulas cargadas ({classes.length})
            </h2>

            {classes.length === 0 ? (
              <p style={{ color: 'var(--text-2)', fontSize: '0.9rem', margin: 0 }}>
                Aún no subiste videos reales (en <strong>/estudio</strong> se muestran las 3 tarjetas guía hasta que publiques el primero).
              </p>
            ) : (
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {classes.map((c) => (
                  <div
                    key={c.id}
                    className="surface-card"
                    style={{
                      padding: '1.1rem 1.35rem',
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                        <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>
                          {c.roadmap_stage || 'General'}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: c.is_published ? 'var(--ok)' : 'var(--text-3)' }}>
                          · {c.is_published ? 'Publicada' : 'Oculta'}
                        </span>
                      </div>
                      <strong style={{ display: 'block', fontSize: '0.98rem' }}>{c.title}</strong>
                      {c.video_url && (
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-3)' }}>{c.video_url}</span>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleToggleClass(c.id, c.is_published)}
                        className="btn-ghost"
                        style={{ minHeight: '36px', padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                      >
                        {c.is_published ? 'Ocultar' : 'Publicar'}
                      </button>
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleDeleteClass(c.id)}
                        className="btn-ghost"
                        style={{
                          minHeight: '36px',
                          padding: '0.35rem 0.75rem',
                          fontSize: '0.8rem',
                          color: '#fca5a5',
                        }}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  )
}
