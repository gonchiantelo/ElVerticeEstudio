import { AppLink } from '@/router'
import { STUDIO_CONFIG } from '@/lib/studioConfig'

export default function HomePage() {
  return (
    <main className="container-clean" style={{ paddingBlock: 'clamp(2.75rem, 7vw, 5rem)' }}>
      {/* Hero minimalista */}
      <section style={{ maxWidth: '760px', marginBottom: '3.75rem' }}>
        <p
          style={{
            margin: '0 0 0.65rem',
            fontSize: '0.8rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
          }}
        >
          Producción musical explicada en simple · Estudio de {STUDIO_CONFIG.producerShortName}
        </p>

        <h1
          style={{
            fontSize: 'clamp(2.1rem, 5vw, 3.35rem)',
            fontWeight: 850,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            margin: '0 0 1.15rem',
          }}
        >
          Entendé qué hace cada pieza en tu canción y llevala a sonido de estudio.
        </h1>

        <p
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            color: 'var(--text-2)',
            lineHeight: 1.65,
            margin: '0 0 2rem',
            maxWidth: '640px',
          }}
        >
          Una guía visual y minimalista pensada para quien empieza de cero: descubrí para qué sirve cada herramienta en la voz, el beat y el máster, sin perderte en tecnicismos, y conectá directo con{' '}
          <strong style={{ color: 'var(--text-1)', fontWeight: 600 }}>
            {STUDIO_CONFIG.producerName}
          </strong>{' '}
          para sesiones 1 a 1, mezcla o mastering.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <AppLink href="/cadena" className="btn-primary">
            Explorar la Cadena de Audio →
          </AppLink>
          <AppLink href="/estudio" className="btn-ghost">
            Ver Estudio &amp; Clases con {STUDIO_CONFIG.producerShortName}
          </AppLink>
        </div>
      </section>

      {/* Mapa mental visual en 3 bloques (Cero jerga) */}
      <section aria-labelledby="mapa-heading" style={{ marginBottom: '3.75rem' }}>
        <div style={{ marginBottom: '1.1rem' }}>
          <h2
            id="mapa-heading"
            style={{
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--text-3)',
              margin: 0,
            }}
          >
            El mapa completo en 3 pasos
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1rem',
          }}
        >
          <article className="surface-card" style={{ padding: '1.5rem' }}>
            <div
              style={{
                fontSize: '0.76rem',
                fontWeight: 700,
                color: 'var(--vocal)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '0.45rem',
              }}
            >
              1 · Tu Voz
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.45rem' }}>
              Afinar, limpiar y emparejar
            </h3>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-2)' }}>
              Cómo pasar de una grabación cruda de cuarto a una voz clara, firme adelante y con espacio sin sonar a baño.
            </p>
          </article>

          <article className="surface-card" style={{ padding: '1.5rem' }}>
            <div
              style={{
                fontSize: '0.76rem',
                fontWeight: 700,
                color: 'var(--beat)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '0.45rem',
              }}
            >
              2 · El Beat
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.45rem' }}>
              Dar margen y hacerle lugar a la letra
            </h3>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-2)' }}>
              Por qué no hay que sobre-procesar una pista descargada y cómo abrir un pequeño bolsillo para que la voz no pelee con la música.
            </p>
          </article>

          <article className="surface-card" style={{ padding: '1.5rem' }}>
            <div
              style={{
                fontSize: '0.76rem',
                fontWeight: 700,
                color: 'var(--master)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '0.45rem',
              }}
            >
              3 · El Máster
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.45rem' }}>
              Unir todo y darle volumen comercial
            </h3>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-2)' }}>
              El embudo final: pegar la voz con el beat, asegurar que los bajos suenen en celulares y llegar al nivel de Spotify sin distorsionar.
            </p>
          </article>
        </div>
      </section>

      {/* Bloque Estudio de Pato */}
      <section
        className="surface-card"
        aria-labelledby="estudio-cta-heading"
        style={{
          padding: 'clamp(1.6rem, 4vw, 2.35rem)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.75rem',
          alignItems: 'center',
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.74rem',
              fontWeight: 700,
              color: '#ddd6fe',
              background: 'var(--accent-soft)',
              padding: '0.22rem 0.65rem',
              borderRadius: '999px',
              marginBottom: '0.75rem',
            }}
          >
            Aprendizaje + Estudio Real
          </span>
          <h2 id="estudio-cta-heading" style={{ fontSize: '1.55rem', fontWeight: 820, margin: '0 0 0.55rem', lineHeight: 1.2 }}>
            ¿Querés destrabar tu mezcla junto a {STUDIO_CONFIG.producerName} o grabar y masterizar en su estudio?
          </h2>
          <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--text-2)' }}>
            Usá la herramienta gratuita todas las veces que quieras mientras producís. Y cuando quieras dar el salto, mirá sus cápsulas prácticas o reservá una sesión 1 a 1 sobre tu propia canción.
          </p>
        </div>

        <div style={{ display: 'grid', gap: '0.7rem' }}>
          <AppLink
            href="/estudio#capsulas"
            className="surface-subtle"
            style={{
              padding: '1rem 1.15rem',
              textDecoration: 'none',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <strong style={{ display: 'block', fontSize: '0.95rem' }}>Cápsulas en Video</strong>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-2)' }}>
                Ejemplos cortos de mezcla y mastering real
              </span>
            </div>
            <span aria-hidden="true" style={{ color: 'var(--text-2)' }}>
              →
            </span>
          </AppLink>

          <AppLink
            href="/estudio#reservar"
            className="surface-subtle"
            style={{
              padding: '1rem 1.15rem',
              textDecoration: 'none',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderColor: 'var(--accent-border)',
            }}
          >
            <div>
              <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                Sesiones 1 a 1 &amp; Servicios de Estudio
              </strong>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-2)' }}>
                Mentoría sobre tu tema, mezcla por pistas o máster
              </span>
            </div>
            <span aria-hidden="true" style={{ color: '#ddd6fe' }}>
              →
            </span>
          </AppLink>
        </div>
      </section>
    </main>
  )
}
