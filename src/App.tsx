import Navbar from '@/components/Navbar'
import { AppLink, RouterProvider, useAppPath } from '@/router'
import HomePage from '@/pages/HomePage'
import ArtistasPage from '@/pages/ArtistasPage'
import CadenaPage from '@/pages/CadenaPage'
import EstudioPage from '@/pages/EstudioPage'
import { STUDIO_CONFIG } from '@/lib/studioConfig'

function PageOutlet() {
  const pathname = useAppPath()

  if (pathname.startsWith('/artistas')) {
    return <ArtistasPage />
  }
  if (pathname.startsWith('/cadena') || pathname.startsWith('/app/manual')) {
    return <CadenaPage />
  }
  if (pathname.startsWith('/estudio') || pathname.startsWith('/app/clases')) {
    return <EstudioPage />
  }
  return <HomePage />
}

export default function App() {
  return (
    <RouterProvider>
      <div className="grain-overlay" aria-hidden="true" />
      <Navbar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <PageOutlet />
      </div>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <div className="brand-mark" style={{ marginBottom: '12px' }}>
                <img
                  src={STUDIO_CONFIG.logoImage}
                  alt="Logo El Vértice Estudio"
                  className="brand-logo-img"
                  width={36}
                  height={36}
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span className="brand-mark-main">{STUDIO_CONFIG.brandName}</span>
                  <span className="brand-mark-sub">{STUDIO_CONFIG.studioSubLabel}</span>
                </div>
              </div>
              <p style={{ margin: 0, color: 'var(--gray)', fontSize: '0.88rem', maxWidth: '34ch', lineHeight: 1.6 }}>
                Estudio de grabación, producción, mezcla y mastering en Buenos Aires desde 2018. +10 álbumes editados con instrumentos reales y beats.
              </p>
            </div>

            <div>
              <p className="footer-col-title">Recorrido</p>
              <ul className="footer-links">
                <li>
                  <AppLink href="/">Estudio &amp; Proyectos</AppLink>
                </li>
                <li>
                  <AppLink href="/artistas">Roster &amp; Perfiles de Artistas</AppLink>
                </li>
                <li>
                  <AppLink href="/cadena">Cadena de Audio Interactiva</AppLink>
                </li>
                <li>
                  <AppLink href="/estudio">Sesiones, Servicios &amp; Clases</AppLink>
                </li>
              </ul>
            </div>

            <div>
              <p className="footer-col-title">Servicios de Estudio</p>
              <ul className="footer-links">
                <li>
                  <AppLink href="/estudio#servicios">Grabación &amp; Instrumentos Reales</AppLink>
                </li>
                <li>
                  <AppLink href="/estudio#servicios">Mezcla &amp; Mastering Streaming</AppLink>
                </li>
                <li>
                  <AppLink href="/estudio#servicios">Mentoría 1 a 1 sobre tu Mezcla</AppLink>
                </li>
              </ul>
            </div>

            <div>
              <p className="footer-col-title">Contacto Directo</p>
              <ul className="footer-links">
                <li>
                  <AppLink href="/estudio#reservar">Pedir presupuesto / Agendar →</AppLink>
                </li>
                <li>
                  <a href={STUDIO_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer">
                    Instagram {STUDIO_CONFIG.instagramHandle}
                  </a>
                </li>
                <li>
                  <AppLink href="/cadena">Diagnóstico rápido de mezcla</AppLink>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {STUDIO_CONFIG.brandName} · Buenos Aires, Argentina</span>
            <span>Grabación · Producción · Mezcla · Mastering</span>
          </div>
        </div>
      </footer>
    </RouterProvider>
  )
}
