import Navbar from '@/components/Navbar'
import { RouterProvider, useAppPath } from '@/router'
import HomePage from '@/pages/HomePage'
import CadenaPage from '@/pages/CadenaPage'
import EstudioPage from '@/pages/EstudioPage'

function PageOutlet() {
  const pathname = useAppPath()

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
      <Navbar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <PageOutlet />
      </div>
      <footer
        style={{
          borderTop: '1px solid var(--border)',
          padding: '1.75rem 0',
          marginTop: '4rem',
          fontSize: '0.82rem',
          color: 'var(--text-3)',
        }}
      >
        <div
          className="container-clean"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <span>ProductionsDuks · Herramienta abierta de producción &amp; Estudio de Pato</span>
          <span>Aprendé a escuchar tu mezcla o trabajala directo en el estudio.</span>
        </div>
      </footer>
    </RouterProvider>
  )
}
