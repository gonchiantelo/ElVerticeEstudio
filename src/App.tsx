import Navbar from '@/components/Navbar'
import { LeadModalProvider, useLeadModal } from '@/components/LeadCaptureModals'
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

function FloatingWhatsappButton() {
  const { openWhatsappModal } = useLeadModal()
  return (
    <button
      type="button"
      className="wa-float"
      onClick={() => openWhatsappModal('Botón flotante WhatsApp')}
      aria-label="Consultar por WhatsApp con El Vértice Estudio"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.84 9.84 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.88-9.88 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
      </svg>
      <span className="wa-float-label">WhatsApp Estudio</span>
    </button>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <LeadModalProvider>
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
                  <AppLink href="/cadena">Guía Gratis: Voz + Beat</AppLink>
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
                  <a
                    href={`https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent('Hola El Vértice Estudio! Quiero consultar por grabación, mezcla o producción.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp {STUDIO_CONFIG.whatsappDisplay}
                  </a>
                </li>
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
            <span>
              © {new Date().getFullYear()} {STUDIO_CONFIG.brandName} · Productor Principal &amp; Fundador: {STUDIO_CONFIG.producerName}
            </span>
            <span>Buenos Aires · Grabación · Producción · Mezcla · Mastering</span>
          </div>
        </div>
      </footer>

      {/* Botón flotante permanente de WhatsApp del estudio */}
      <FloatingWhatsappButton />
      </LeadModalProvider>
    </RouterProvider>
  )
}
