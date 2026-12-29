'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createBrowserClient } from '@supabase/ssr'

type BookingRow = {
  id: string
  scheduled_at: string | null
  status: string
  notes: string | null
}

export default function PerfilPage() {
  const [userId, setUserId] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [nameColumn, setNameColumn] = useState('display_name')
  const [displayName, setDisplayName] = useState('')
  const [phone, setPhone] = useState('')
  const [bio, setBio] = useState('')
  const [bookings, setBookings] = useState<BookingRow[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (!url || !key) {
      setLoading(false)
      return
    }

    const supabase = createBrowserClient(url, key)
    let mounted = true

    const load = async () => {
      const { data: auth } = await supabase.auth.getUser()
      if (!auth.user || !mounted) {
        setLoading(false)
        return
      }

      setUserId(auth.user.id)
      setEmail(auth.user.email || '')

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', auth.user.id)
        .single()

      if (mounted && profile) {
        let col = 'display_name'
        if ('full_name' in profile) col = 'full_name'
        else if ('name' in profile) col = 'name'
        setNameColumn(col)
        setDisplayName(profile.full_name || profile.name || profile.display_name || '')
        setPhone(profile.phone_number || '')
        setBio(profile.bio || '')
      }

      try {
        const { data: myBookings } = await supabase
          .from('mentorship_bookings')
          .select('id, scheduled_at, status, notes')
          .eq('student_id', auth.user.id)
          .order('scheduled_at', { ascending: false })

        if (mounted && myBookings) {
          setBookings(myBookings)
        }
      } catch {
        // Si la tabla no tiene filas o políticas aún, seguimos sin romper la vista
      }

      if (mounted) setLoading(false)
    }

    load()
    return () => {
      mounted = false
    }
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!userId) return
    setSaving(true)
    setStatusMsg(null)

    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )
      const payload: Record<string, unknown> = {
        phone_number: phone.trim() || null,
        bio: bio.trim() || null,
        onboarding_completed: true,
      }
      payload[nameColumn] = displayName.trim()

      const { error } = await supabase.from('profiles').update(payload).eq('id', userId)
      if (error) throw error
      setStatusMsg({ type: 'ok', text: 'Tus datos se guardaron correctamente.' })
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'No se pudo actualizar el perfil.'
      setStatusMsg({ type: 'err', text: msg })
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <main className="container-clean" style={{ paddingBlock: '3.5rem' }}>
        <p style={{ color: 'var(--text-2)' }}>Cargando tu cuenta...</p>
      </main>
    )
  }

  const statusBadge = (status: string) => {
    if (status === 'confirmed') return { label: 'Confirmada por Pato', color: 'var(--ok)' }
    if (status === 'canceled') return { label: 'Cancelada', color: 'var(--danger)' }
    return { label: 'Pendiente de respuesta', color: 'var(--warn)' }
  }

  return (
    <main className="container-clean" style={{ paddingBlock: '3rem' }}>
      <div style={{ maxWidth: '680px', marginInline: 'auto', display: 'grid', gap: '2rem' }}>
        <header>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0 0 0.35rem' }}>Mi cuenta</h1>
          <p style={{ color: 'var(--text-2)', margin: 0, fontSize: '0.95rem' }}>
            Datos opcionales para que Pato te ubique rápido cuando reserves una sesión o mandes una maqueta.
          </p>
        </header>

        <section className="surface-card" style={{ padding: '1.75rem' }} aria-labelledby="datos-heading">
          <h2 id="datos-heading" style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 1.25rem' }}>
            Tus datos de contacto
          </h2>

          {statusMsg && (
            <div
              role="status"
              style={{
                padding: '0.75rem 1rem',
                marginBottom: '1.25rem',
                borderRadius: 'var(--radius-md)',
                background:
                  statusMsg.type === 'ok' ? 'var(--ok-soft)' : 'rgba(248, 113, 113, 0.1)',
                border: `1px solid ${
                  statusMsg.type === 'ok' ? 'rgba(52, 211, 153, 0.35)' : 'rgba(248, 113, 113, 0.3)'
                }`,
                color: statusMsg.type === 'ok' ? '#a7f3d0' : '#fca5a5',
                fontSize: '0.88rem',
              }}
            >
              {statusMsg.text}
            </div>
          )}

          <form onSubmit={handleSave} style={{ display: 'grid', gap: '1.1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div className="field-group">
                <label htmlFor="prof-name" className="field-label">
                  Nombre o proyecto artístico
                </label>
                <input
                  id="prof-name"
                  name="display_name"
                  type="text"
                  autoComplete="name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="field-input"
                  placeholder="Tu nombre"
                />
              </div>

              <div className="field-group">
                <label htmlFor="prof-email" className="field-label">
                  Email de tu cuenta
                </label>
                <input
                  id="prof-email"
                  type="email"
                  value={email}
                  disabled
                  className="field-input"
                  style={{ opacity: 0.6 }}
                />
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="prof-phone" className="field-label">
                WhatsApp (opcional, recomendado para coordinar sesiones)
              </label>
              <input
                id="prof-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="field-input"
                placeholder="Ej: +54 9 11 ... / +598 99 ..."
              />
            </div>

            <div className="field-group">
              <label htmlFor="prof-bio" className="field-label">
                ¿Qué programa (DAW) usás o qué estilo estás haciendo? (opcional)
              </label>
              <textarea
                id="prof-bio"
                name="bio"
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="field-input"
                placeholder="Ej: Grabo voces en mi cuarto con FL Studio, hago trap y pop urbano..."
              />
            </div>

            <div>
              <button type="submit" disabled={saving} className="btn-primary">
                {saving ? 'Guardando...' : 'Guardar cambios'}
              </button>
            </div>
          </form>
        </section>

        <section className="surface-card" style={{ padding: '1.75rem' }} aria-labelledby="sesiones-heading">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            <h2 id="sesiones-heading" style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>
              Mis consultas y sesiones con Pato
            </h2>
            <Link href="/estudio#reservar" className="btn-ghost" style={{ minHeight: '38px', padding: '0.4rem 0.85rem', fontSize: '0.84rem' }}>
              Nueva consulta / sesión
            </Link>
          </div>

          {bookings.length === 0 ? (
            <p style={{ color: 'var(--text-2)', fontSize: '0.9rem', margin: 0 }}>
              Todavía no enviaste ninguna solicitud al estudio. Podés agendar una sesión 1 a 1 o cotizar una mezcla desde{' '}
              <Link href="/estudio#reservar" style={{ color: '#ddd6fe', fontWeight: 600 }}>
                Estudio & Clases
              </Link>
              .
            </p>
          ) : (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {bookings.map((b) => {
                const badge = statusBadge(b.status)
                return (
                  <div key={b.id} className="surface-subtle" style={{ padding: '1rem 1.15rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>
                        {b.scheduled_at
                          ? new Date(b.scheduled_at).toLocaleDateString('es-ES', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })
                          : 'Solicitud enviada'}
                      </span>
                      <span
                        style={{
                          fontSize: '0.76rem',
                          fontWeight: 600,
                          color: badge.color,
                          padding: '0.18rem 0.6rem',
                          borderRadius: '999px',
                          border: `1px solid ${badge.color}`,
                        }}
                      >
                        {badge.label}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-1)', whiteSpace: 'pre-line' }}>
                      {b.notes || 'Consulta de sesión'}
                    </p>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
