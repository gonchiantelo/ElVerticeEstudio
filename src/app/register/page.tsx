import { signup } from '../auth/actions'
import Link from 'next/link'

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>
}) {
  const params = await searchParams
  const error = params?.error
  const nextPath = params?.next || '/cadena'

  return (
    <main
      className="container-clean"
      style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBlock: '3.5rem',
      }}
    >
      <div className="surface-card" style={{ width: '100%', maxWidth: '420px', padding: '2.25rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 0.4rem' }}>
          Crear cuenta gratuita
        </h1>
        <p style={{ color: 'var(--text-2)', fontSize: '0.9rem', margin: '0 0 1.75rem' }}>
          Sin tarjeta ni datos pesados. Guardá tu avance y coordiná sesiones o feedback con Pato.
        </p>

        {error && (
          <div
            role="alert"
            style={{
              padding: '0.75rem 1rem',
              marginBottom: '1.25rem',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(248, 113, 113, 0.1)',
              border: '1px solid rgba(248, 113, 113, 0.3)',
              color: '#fca5a5',
              fontSize: '0.86rem',
            }}
          >
            {error}
          </div>
        )}

        <form action={signup} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <input type="hidden" name="next" value={nextPath} />

          <div className="field-group">
            <label htmlFor="reg-name" className="field-label">
              Nombre o nombre artístico
            </label>
            <input
              id="reg-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Ej: Gonza"
              className="field-input"
            />
          </div>

          <div className="field-group">
            <label htmlFor="reg-email" className="field-label">
              Email
            </label>
            <input
              id="reg-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="tu@email.com"
              className="field-input"
            />
          </div>

          <div className="field-group">
            <label htmlFor="reg-password" className="field-label">
              Contraseña
            </label>
            <input
              id="reg-password"
              name="password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              aria-describedby="reg-pass-hint"
              placeholder="Mínimo 6 caracteres"
              className="field-input"
            />
            <span id="reg-pass-hint" className="field-hint">
              Al menos 6 caracteres.
            </span>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.4rem' }}>
            Crear cuenta
          </button>
        </form>

        <p
          style={{
            marginTop: '1.5rem',
            marginBottom: 0,
            textAlign: 'center',
            fontSize: '0.86rem',
            color: 'var(--text-2)',
          }}
        >
          ¿Ya tenés cuenta?{' '}
          <Link
            href={`/login?next=${encodeURIComponent(nextPath)}`}
            style={{ color: '#ddd6fe', fontWeight: 600 }}
          >
            Iniciá sesión
          </Link>
        </p>
      </div>
    </main>
  )
}
