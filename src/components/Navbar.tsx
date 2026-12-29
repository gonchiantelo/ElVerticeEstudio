'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createBrowserClient } from '@supabase/ssr'
import { useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { STUDIO_CONFIG } from '@/lib/studioConfig'

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [role, setRole] = useState<string | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (!url || !key) {
      setReady(true)
      return
    }

    const supabase = createBrowserClient(url, key)
    let mounted = true

    const loadRole = async (uid: string) => {
      try {
        const { data } = await supabase.from('profiles').select('role').eq('id', uid).single()
        if (mounted) setRole(data?.role ?? null)
      } catch {
        // Silencioso si el perfil aún no existe
      }
    }

    supabase.auth.getUser().then(({ data }) => {
      if (!mounted) return
      setUser(data.user ?? null)
      if (data.user) {
        loadRole(data.user.id).finally(() => {
          if (mounted) setReady(true)
        })
      } else {
        setReady(true)
      }
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return
      setUser(session?.user ?? null)
      if (session?.user) {
        loadRole(session.user.id)
      } else {
        setRole(null)
      }
    })

    return () => {
      mounted = false
      listener.subscription.unsubscribe()
    }
  }, [])

  const handleLogout = async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (url && key) {
      const supabase = createBrowserClient(url, key)
      await supabase.auth.signOut()
    }
    router.push('/')
    router.refresh()
  }

  const navItems = [
    { href: '/', label: 'Inicio' },
    { href: '/cadena', label: 'Cadena de Audio' },
    { href: '/estudio', label: `Estudio & Clases` },
  ]

  return (
    <header className="site-header">
      <div className="container-clean site-header-inner">
        <Link
          href="/"
          style={{
            textDecoration: 'none',
            fontWeight: 800,
            fontSize: '0.95rem',
            letterSpacing: '-0.02em',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            flexShrink: 0,
          }}
        >
          <span>{STUDIO_CONFIG.brandName}</span>
          <span
            className="hide-mobile"
            style={{
              fontSize: '0.72rem',
              fontWeight: 600,
              color: 'var(--text-3)',
              padding: '0.12rem 0.45rem',
              borderRadius: '999px',
              border: '1px solid var(--border)',
            }}
          >
            con {STUDIO_CONFIG.producerShortName}
          </span>
        </Link>

        <nav aria-label="Principal" className="nav-links">
          {navItems.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </Link>
            )
          })}
          {role === 'productor' && (
            <Link
              href="/admin"
              className="nav-link"
              aria-current={pathname.startsWith('/admin') ? 'page' : undefined}
              style={{ color: '#ddd6fe' }}
            >
              Panel {STUDIO_CONFIG.producerShortName}
            </Link>
          )}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
          {!ready ? (
            <span style={{ width: '72px' }} aria-hidden="true" />
          ) : user ? (
            <>
              <Link
                href="/perfil"
                className="nav-link"
                aria-current={pathname.startsWith('/perfil') ? 'page' : undefined}
              >
                Mi cuenta
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="nav-link hide-mobile"
                style={{ background: 'transparent', cursor: 'pointer', fontFamily: 'inherit' }}
              >
                Salir
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="nav-link"
              aria-current={pathname === '/login' ? 'page' : undefined}
              style={{ borderColor: 'var(--border)' }}
            >
              Entrar
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
