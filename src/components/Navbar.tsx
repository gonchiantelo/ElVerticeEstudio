'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { STUDIO_CONFIG } from '@/lib/studioConfig'

export default function Navbar() {
  const pathname = usePathname()

  const navItems = [
    { href: '/', label: 'Inicio' },
    { href: '/cadena', label: 'Cadena de Audio' },
    { href: '/estudio', label: 'Estudio & Clases' },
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
            gap: '0.45rem',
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
              padding: '0.12rem 0.48rem',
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
        </nav>

        <div className="hide-mobile" style={{ flexShrink: 0 }}>
          <Link
            href="/estudio#reservar"
            className="btn-accent"
            style={{ minHeight: '36px', padding: '0.35rem 0.85rem', fontSize: '0.82rem' }}
          >
            Reservar sesión
          </Link>
        </div>
      </div>
    </header>
  )
}
