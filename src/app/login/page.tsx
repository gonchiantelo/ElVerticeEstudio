import { login } from '../auth/actions'
import Link from 'next/link'

export default async function LoginPage({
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
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 0.4rem' }}>Iniciar sesión</h1>
        <p style={{ color: 'var(--text-2)', fontSize: '0.9rem', margin: '0 0 1.75rem' }}>
          Accedé para sincronizar tu progreso en la cadena y ver tus sesiones con Pato.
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

        <form action={login} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <input type="hidden" name="next" value={nextPath} />

          <div className="field-group">
            <label htmlFor="login-email" className="field-label">
              Email
            </label>
            <input
              id="login-email"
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
            <label htmlFor="login-password" className="field-label">
              Contraseña
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="Tu contraseña"
              className="field-input"
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.4rem' }}>
            Entrar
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
          ¿Todavía no tenés cuenta?{' '}
          <Link
            href={`/register?next=${encodeURIComponent(nextPath)}`}
            style={{ color: '#ddd6fe', fontWeight: 600 }}
          >
            Creá una gratis
          </Link>
        </p>
      </div>
    </main>
  )
}
