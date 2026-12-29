import { AppLink } from '@/router'
import { STUDIO_CONFIG } from '@/lib/studioConfig'

export default function HomePage() {
  return (
    <main>
      {/* 1. PILLAR HERO CINEMATOGRÁFICO (Inspirado en wannaclap.com/sessions.html) */}
      <section className="phero" aria-labelledby="hero-heading">
        <div className="phero-media" aria-hidden="true">
          <img
            src={STUDIO_CONFIG.heroImage}
            alt=""
            width={1344}
            height={756}
            fetchPriority="high"
          />
        </div>

        <div className="wrap phero-content">
          <p className="kicker">
            01 · ESTUDIO DE GRABACIÓN, MEZCLA &amp; MASTERING · {STUDIO_CONFIG.producerName}
          </p>

          <h1 id="hero-heading" className="display-xl" style={{ maxWidth: '14ch', marginBottom: '22px' }}>
            Donde las canciones toman <em className="ttl-em">forma real.</em>
          </h1>

          <p className="lead" style={{ marginBottom: '34px' }}>
            {STUDIO_CONFIG.producerBio}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            <AppLink href="/estudio#reservar" className="btn-accent">
              <span>Pedir presupuesto / Reservar</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </AppLink>
            <AppLink href="/cadena" className="btn-ghost">
              <span>Explorar Cadena de Audio</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </AppLink>
          </div>
        </div>
      </section>

      {/* 2. BANDA DE ESTADÍSTICAS CON DIVISORES HAIRLINE 1PX */}
      <section className="stats-band" aria-label="Cifras del estudio">
        <div className="wrap" style={{ paddingInline: 0 }}>
          <div className="stats-grid">
            {STUDIO_CONFIG.stats.map((st) => (
              <div key={st.label} className="stat-cell">
                <div className="stat-num">{st.num}</div>
                <div className="stat-label">{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PORTFOLIO: PROYECTOS QUE PASARON POR EL ESTUDIO */}
      <section id="proyectos" className="pad" aria-labelledby="proyectos-heading">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kicker">02 · PORTFOLIO &amp; PRODUCCIONES</p>
              <h2 id="proyectos-heading" className="head-lg">
                Proyectos que pasaron por el <em className="ttl-em">estudio.</em>
              </h2>
            </div>
            <p className="lead" style={{ maxWidth: '42ch', fontSize: '1rem' }}>
              Desde sesiones en vivo con músicos en sala hasta producciones vocales y masterings listos para plataformas digitales.
            </p>
          </div>

          <div className="projects-showcase">
            {STUDIO_CONFIG.featuredProjects.map((proj) => (
              <article key={proj.id} className={`project-card ${proj.spanClass}`}>
                <img
                  src={proj.image}
                  alt={`${proj.artist} — ${proj.title}`}
                  width={800}
                  height={500}
                  loading="lazy"
                />
                <div className="project-overlay">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                    <span className="sample-tag">
                      {proj.isSample ? 'Imagen de muestra · Editable' : proj.genreYear}
                    </span>
                    {proj.listenUrl && (
                      <a
                        href={proj.listenUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="play-cue"
                        aria-label={`Escuchar ${proj.title}`}
                      >
                        ▶
                      </a>
                    )}
                  </div>

                  <div>
                    <p
                      style={{
                        margin: '0 0 6px',
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color: 'var(--acc)',
                      }}
                    >
                      {proj.role}
                    </p>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.25rem, 2.2vw, 1.65rem)',
                        fontWeight: 700,
                        lineHeight: 1.15,
                        margin: '0 0 4px',
                      }}
                    >
                      {proj.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--lead)' }}>
                      {proj.artist} · <span style={{ color: 'var(--gray)' }}>{proj.genreYear}</span>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BANDA DE ARTISTAS Y MÚSICOS DE SESIÓN (Hairline Grid estilo .brands) */}
      <section className="roster-band" aria-labelledby="roster-heading">
        <div
          className="wrap"
          style={{
            paddingBlock: '36px 20px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <p id="roster-heading" className="kicker" style={{ marginBottom: 0 }}>
            ROSTER &amp; ARTISTAS DE EL VÉRTICE ESTUDIO
          </p>
          <AppLink href="/artistas" className="nav-link" style={{ color: 'var(--white)', padding: 0 }}>
            Explorar fichas y perfiles completos →
          </AppLink>
        </div>
        <div className="wrap" style={{ paddingInline: 0 }}>
          <div className="roster-grid">
            {STUDIO_CONFIG.rosterCredits.map((rc) => (
              <div key={rc.name} className="roster-cell">
                <strong
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: 'var(--white)',
                  }}
                >
                  {rc.name}
                </strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--gray)' }}>{rc.role}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="wrap" style={{ paddingBlock: '18px 28px' }}>
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--gray-2)' }}>
            {STUDIO_CONFIG.alsoPassedByNote}
          </p>
        </div>
      </section>

      {/* 5. TIRA DE 4 RETRATOS 3:4: EL ESTUDIO POR DENTRO (Estilo .sess-grid de Wannaclap) */}
      <section className="pad" aria-labelledby="espacios-heading">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kicker">03 · EL ESTUDIO POR DENTRO</p>
              <h2 id="espacios-heading" className="head-lg">
                Un espacio pensado para <em className="ttl-em">crear.</em>
              </h2>
            </div>
            <p className="lead" style={{ maxWidth: '40ch', fontSize: '0.98rem' }}>
              Acústica profesional, equipamiento dedicado y comodidad para que los músicos solo se concentren en la interpretación.
            </p>
          </div>
        </div>

        <div className="wrap-wide">
          <div className="studio-strip">
            {STUDIO_CONFIG.studioStrip.map((item) => (
              <article key={item.id} className="strip-card">
                <img
                  src={item.image}
                  alt={item.title}
                  width={480}
                  height={640}
                  loading="lazy"
                />
                <div className="strip-caption">
                  <span className="strip-kicker">{item.kicker}</span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.2rem',
                      fontWeight: 700,
                      margin: '0 0 4px',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--lead)', lineHeight: 1.45 }}>
                    {item.subtitle}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EL ECOSISTEMA EN 3 PILARES (Hairline 1px Grid .feat) */}
      <section className="pad-sm" aria-labelledby="ecosistema-heading">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kicker">04 · CÓMO TRABAJAMOS</p>
              <h2 id="ecosistema-heading" className="head-lg">
                Estudio formal + <em className="ttl-em">criterio abierto.</em>
              </h2>
            </div>
          </div>

          <div className="hairline-grid">
            <article className="hairline-cell">
              <div>
                <div className="cell-index" style={{ marginBottom: '14px' }}>
                  01 · GRABACIÓN &amp; PRODUCCIÓN
                </div>
                <h3>Sesiones con músicos reales</h3>
                <p>
                  Grabación multicanal en sala, dirección vocal y producción integral para solistas y bandas que buscan un salto real de calidad sonora.
                </p>
              </div>
              <div>
                <AppLink href="/estudio#servicios" className="nav-link" style={{ paddingLeft: 0, color: 'var(--white)' }}>
                  Ver formatos de sesión →
                </AppLink>
              </div>
            </article>

            <article className="hairline-cell">
              <div>
                <div className="cell-index" style={{ marginBottom: '14px' }}>
                  02 · MEZCLA &amp; MASTERING
                </div>
                <h3>Estándar comercial de cierre</h3>
                <p>
                  Podés traer lo grabado en el estudio o enviar tus pistas a distancia para que {STUDIO_CONFIG.producerShortName} realice la mezcla completa y el mastering para streaming.
                </p>
              </div>
              <div>
                <AppLink href="/estudio#reservar" className="nav-link" style={{ paddingLeft: 0, color: 'var(--white)' }}>
                  Cotizar tu lanzamiento →
                </AppLink>
              </div>
            </article>

            <article className="hairline-cell">
              <div>
                <div className="cell-index" style={{ marginBottom: '14px' }}>
                  03 · HERRAMIENTA EDUCATIVA
                </div>
                <h3>Cadena de Audio Interactiva</h3>
                <p>
                  ¿Recién empezás y querés entender para qué sirve un EQ, un compresor o qué pasa en el máster? Explorá nuestra guía visual gratuita antes o después de tu sesión.
                </p>
              </div>
              <div>
                <AppLink href="/cadena" className="nav-link" style={{ paddingLeft: 0, color: 'var(--acc)' }}>
                  Abrir la Cadena Interactiva →
                </AppLink>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 7. BANDA DE CIERRE EDITORIAL (.cta-band) */}
      <section className="cta-band" aria-labelledby="closing-heading">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <p className="kicker">05 · PRÓXIMO LANZAMIENTO</p>
          <h2 id="closing-heading" className="head-lg" style={{ maxWidth: '18ch', marginBottom: '18px' }}>
            Hablemos de tu próximo <em className="ttl-em">proyecto.</em>
          </h2>
          <p className="lead" style={{ textAlign: 'center', marginBottom: '32px' }}>
            Ya sea para reservar horas de grabación, mezclar un single terminado o tener una mentoría 1 a 1 en el control room con {STUDIO_CONFIG.producerShortName}.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px' }}>
            <AppLink href="/estudio#reservar" className="btn-primary">
              <span>Pedir presupuesto</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </AppLink>
            <AppLink href="/estudio#capsulas" className="btn-ghost">
              <span>Ver cápsulas &amp; servicios</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </AppLink>
          </div>
        </div>
      </section>
    </main>
  )
}
