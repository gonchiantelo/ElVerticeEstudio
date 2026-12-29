import { AppLink, useAppPath } from '@/router'
import { STUDIO_CONFIG } from '@/lib/studioConfig'

export default function Navbar() {
  const pathname = useAppPath()

  const navItems = [
    { href: '/', label: 'Estudio' },
    { href: '/artistas', label: 'Artistas' },
    { href: '/cadena', label: 'Cadena de Audio' },
    { href: '/estudio', label: 'Sesiones & Clases' },
  ]

  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <AppLink href="/" className="brand-mark">
          <img
            src={STUDIO_CONFIG.logoImage}
            alt="Logo El Vértice Estudio"
            className="brand-logo-img"
            width={34}
            height={34}
          />
          <span className="brand-mark-main">{STUDIO_CONFIG.brandName}</span>
          <span className="brand-mark-sub hide-mobile">{STUDIO_CONFIG.studioSubLabel}</span>
        </AppLink>

        <nav aria-label="Principal" className="nav-links">
          {navItems.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
            return (
              <AppLink
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </AppLink>
            )
          })}
        </nav>

        <div className="hide-mobile" style={{ flexShrink: 0 }}>
          <AppLink
            href="/estudio#reservar"
            className="btn-ghost"
            style={{ minHeight: '38px', padding: '9px 16px', fontSize: '11px' }}
          >
            <span>Pedir presupuesto</span>
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          </AppLink>
        </div>
      </div>
    </header>
  )
}
