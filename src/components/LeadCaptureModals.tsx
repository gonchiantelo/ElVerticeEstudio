import { createContext, useContext, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { STUDIO_CONFIG } from '@/lib/studioConfig'

type LeadModalContextValue = {
  openWhatsappModal: (contextNote?: string) => void
  openNewsletterModal: () => void
}

const LeadModalContext = createContext<LeadModalContextValue>({
  openWhatsappModal: () => {},
  openNewsletterModal: () => {},
})

export function useLeadModal() {
  return useContext(LeadModalContext)
}

const POPUP_DISMISSED_KEY = 'elvertice_lead_popup_v1'

type UserRole = 'Artista / Banda' | 'Oyente / Fan' | 'Productora / Evento'

const GOALS_BY_ROLE: Record<UserRole, string[]> = {
  'Artista / Banda': [
    'Grabar en el estudio',
    'Mezcla y Mastering',
    'Producción de beats / tema completo',
    'Sumar mi perfil al Roster',
  ],
  'Oyente / Fan': [
    'Enterarme de próximos lanzamientos',
    'Info de fechas y shows en vivo',
    'Seguir a los artistas del estudio',
  ],
  'Productora / Evento': [
    'Contratar un artista (Booking)',
    'Producción musical / audiovisual',
    'Alianza comercial con el estudio',
  ],
}

export function LeadModalProvider({ children }: { children: ReactNode }) {
  // Estado Modal Pre-calificación WhatsApp
  const [waOpen, setWaOpen] = useState(false)
  const [waContextNote, setWaContextNote] = useState<string>('')
  const [waRole, setWaRole] = useState<UserRole>('Artista / Banda')
  const [waGoal, setWaGoal] = useState<string>(GOALS_BY_ROLE['Artista / Banda'][0])
  const [waHasDemo, setWaHasDemo] = useState<string>('Sí, ya tengo maqueta')
  const [waName, setWaName] = useState('')
  const [waEmail, setWaEmail] = useState('')

  // Estado Pop-up de Novedades / Lanzamientos
  const [newsOpen, setNewsOpen] = useState(false)
  const [newsRole, setNewsRole] = useState<'Oyente / Fan' | 'Artista / Productor'>('Oyente / Fan')
  const [newsName, setNewsName] = useState('')
  const [newsContact, setNewsContact] = useState('')
  const [newsSent, setNewsSent] = useState(false)

  // Mostrar pop-up de novedades una sola vez tras 18s de navegación
  useEffect(() => {
    try {
      if (localStorage.getItem(POPUP_DISMISSED_KEY)) return
    } catch {
      return
    }
    const timer = window.setTimeout(() => {
      setNewsOpen((prev) => (prev ? prev : true))
    }, 18000)
    return () => window.clearTimeout(timer)
  }, [])

  const openWhatsappModal = (contextNote = '') => {
    setWaContextNote(contextNote)
    setNewsOpen(false)
    setWaOpen(true)
  }

  const openNewsletterModal = () => {
    setWaOpen(false)
    setNewsSent(false)
    setNewsOpen(true)
  }

  const closeNewsletterModal = () => {
    setNewsOpen(false)
    try {
      localStorage.setItem(POPUP_DISMISSED_KEY, '1')
    } catch {
      // ignore
    }
  }

  const handleRoleChange = (role: UserRole) => {
    setWaRole(role)
    setWaGoal(GOALS_BY_ROLE[role][0])
  }

  const handleWhatsappSubmit = (e: FormEvent) => {
    e.preventDefault()
    const lines = [
      'Hola El Vértice Estudio! Te escribo desde la web:',
      waName.trim() ? `• Nombre: ${waName.trim()}` : null,
      `• Perfil: ${waRole}`,
      `• Busco: ${waGoal}`,
      waRole === 'Artista / Banda' ? `• Maqueta / Material: ${waHasDemo}` : null,
      waEmail.trim() ? `• Email: ${waEmail.trim()}` : null,
      waContextNote ? `• Referencia: ${waContextNote}` : null,
    ].filter(Boolean)

    const url = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n'),
    )}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setWaOpen(false)
  }

  const handleNewsSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!newsContact.trim()) return
    try {
      localStorage.setItem(POPUP_DISMISSED_KEY, '1')
    } catch {
      // ignore
    }
    setNewsSent(true)
  }

  const newsWhatsappHref = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    [
      'Hola El Vértice Estudio! Quiero sumarme a la lista de lanzamientos y novedades:',
      newsName.trim() ? `• Nombre: ${newsName.trim()}` : null,
      `• Soy: ${newsRole}`,
      `• Contacto: ${newsContact.trim()}`,
    ]
      .filter(Boolean)
      .join('\n'),
  )}`

  return (
    <LeadModalContext.Provider value={{ openWhatsappModal, openNewsletterModal }}>
      {children}

      {/* 1. MODAL PRE-CALIFICACIÓN WHATSAPP */}
      {waOpen && (
        <div
          className="lead-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-modal-title"
          onClick={() => setWaOpen(false)}
        >
          <div className="lead-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="tm-modal-close"
              aria-label="Cerrar"
              onClick={() => setWaOpen(false)}
            >
              ✕
            </button>

            <p className="kicker" style={{ marginBottom: '8px' }}>
              WHATSAPP DIRECTO · {STUDIO_CONFIG.brandName.toUpperCase()}
            </p>
            <h2 id="wa-modal-title" className="head-md" style={{ marginBottom: '8px' }}>
              Contanos rápido qué necesitás
            </h2>
            <p style={{ margin: '0 0 18px', fontSize: '0.88rem', color: 'var(--gray)', lineHeight: 1.5 }}>
              Así tu mensaje llega armado con la info clave a {STUDIO_CONFIG.producerShortName} ({STUDIO_CONFIG.whatsappDisplay}) y te respondemos mucho más rápido.
            </p>

            <form onSubmit={handleWhatsappSubmit} className="lead-form">
              <div className="lead-field">
                <span className="lead-label">1. ¿Quién sos?</span>
                <div className="lead-chips">
                  {(['Artista / Banda', 'Oyente / Fan', 'Productora / Evento'] as UserRole[]).map(
                    (role) => (
                      <button
                        key={role}
                        type="button"
                        className={`lead-chip ${waRole === role ? 'is-selected' : ''}`}
                        onClick={() => handleRoleChange(role)}
                      >
                        {role}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="lead-field">
                <span className="lead-label">2. ¿Qué estás buscando?</span>
                <div className="lead-chips">
                  {GOALS_BY_ROLE[waRole].map((goal) => (
                    <button
                      key={goal}
                      type="button"
                      className={`lead-chip ${waGoal === goal ? 'is-selected' : ''}`}
                      onClick={() => setWaGoal(goal)}
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>

              {waRole === 'Artista / Banda' && (
                <div className="lead-field">
                  <span className="lead-label">3. ¿Ya tenés maqueta o material grabado?</span>
                  <div className="lead-chips">
                    {[
                      'Sí, ya tengo maqueta',
                      'Todavía no, arranco de cero',
                      'Solo quiero info y precios',
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`lead-chip ${waHasDemo === opt ? 'is-selected' : ''}`}
                        onClick={() => setWaHasDemo(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="lead-row-2">
                <label className="lead-field">
                  <span className="lead-label">Tu nombre / nombre artístico</span>
                  <input
                    type="text"
                    value={waName}
                    onChange={(e) => setWaName(e.target.value)}
                    placeholder="Ej: Goking 5"
                    className="roster-search-input"
                  />
                </label>

                <label className="lead-field">
                  <span className="lead-label">Email (opcional, para novedades)</span>
                  <input
                    type="email"
                    value={waEmail}
                    onChange={(e) => setWaEmail(e.target.value)}
                    placeholder="tu@email.com"
                    className="roster-search-input"
                  />
                </label>
              </div>

              <button type="submit" className="btn-accent" style={{ width: '100%', justifyContent: 'center' }}>
                <span>Abrir WhatsApp con mi consulta</span>
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </button>

              <a
                href={`https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent('Hola El Vértice Estudio! Quiero hacer una consulta.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="lead-skip-link"
                onClick={() => setWaOpen(false)}
              >
                Saltar y escribir directo por WhatsApp ↗
              </a>
            </form>
          </div>
        </div>
      )}

      {/* 2. POP-UP DE CAPTACIÓN DE NOVEDADES & LANZAMIENTOS */}
      {newsOpen && (
        <div
          className="lead-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          onClick={closeNewsletterModal}
        >
          <div className="lead-modal lead-modal-compact" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="tm-modal-close"
              aria-label="Cerrar"
              onClick={closeNewsletterModal}
            >
              ✕
            </button>

            {!newsSent ? (
              <>
                <p className="kicker" style={{ marginBottom: '8px' }}>
                  COMUNIDAD · {STUDIO_CONFIG.brandName.toUpperCase()}
                </p>
                <h2 id="news-modal-title" className="head-md" style={{ marginBottom: '8px' }}>
                  Enterate primero de lanzamientos, fechas y promos
                </h2>
                <p style={{ margin: '0 0 18px', fontSize: '0.88rem', color: 'var(--gray)', lineHeight: 1.55 }}>
                  Dejanos tu contacto si sos oyente y querés recibir los nuevos temas del estudio, o si sos artista y querés promos de grabación y recursos gratis.
                </p>

                <form onSubmit={handleNewsSubmit} className="lead-form">
                  <div className="lead-chips">
                    {(['Oyente / Fan', 'Artista / Productor'] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        className={`lead-chip ${newsRole === r ? 'is-selected' : ''}`}
                        onClick={() => setNewsRole(r)}
                      >
                        {r}
                      </button>
                    ))}
                  </div>

                  <label className="lead-field">
                    <span className="lead-label">Nombre</span>
                    <input
                      type="text"
                      value={newsName}
                      onChange={(e) => setNewsName(e.target.value)}
                      placeholder="¿Cómo te llamás?"
                      className="roster-search-input"
                    />
                  </label>

                  <label className="lead-field">
                    <span className="lead-label">Email o WhatsApp *</span>
                    <input
                      type="text"
                      required
                      value={newsContact}
                      onChange={(e) => setNewsContact(e.target.value)}
                      placeholder="tu@email.com o +54 9 11..."
                      className="roster-search-input"
                    />
                  </label>

                  <button type="submit" className="btn-accent" style={{ width: '100%', justifyContent: 'center' }}>
                    <span>Quiero recibir novedades</span>
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                </form>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '12px 4px' }}>
                <p className="kicker" style={{ justifyContent: 'center', marginBottom: '10px' }}>
                  ¡GRACIAS POR SUMARTE!
                </p>
                <h2 className="head-md" style={{ marginBottom: '10px' }}>
                  Confirmalo por WhatsApp en 1 click
                </h2>
                <p style={{ margin: '0 0 20px', fontSize: '0.9rem', color: 'var(--gray)', lineHeight: 1.55 }}>
                  Para que te agendemos directo en la lista de difusión de El Vértice Estudio, enviá tu registro con un toque:
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <a
                    href={newsWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent"
                    style={{ justifyContent: 'center' }}
                    onClick={closeNewsletterModal}
                  >
                    <span>Confirmar en WhatsApp →</span>
                  </a>
                  <button type="button" className="btn-ghost" onClick={closeNewsletterModal}>
                    Seguir recorriendo la web
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </LeadModalContext.Provider>
  )
}
