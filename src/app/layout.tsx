import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'ProductionsDuks · Cadena de Audio & Estudio con Pato',
  description:
    'Entendé de forma simple para qué sirve cada etapa de una cadena de voz, beat y máster, mirá cápsulas prácticas y reservá sesiones o mezcla con Pato.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body>
        <Navbar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>{children}</div>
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
            <span>ProductionsDuks · Herramienta abierta de producción & Estudio de Pato</span>
            <span>Aprendé a escuchar tu mezcla o trabajala directo en el estudio.</span>
          </div>
        </footer>
      </body>
    </html>
  )
}
