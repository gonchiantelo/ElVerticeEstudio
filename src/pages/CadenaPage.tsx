import { useEffect, useState } from 'react'
import { AppLink } from '@/router'
import {
  CHAIN_STEPS,
  CHANNELS,
  DIAGNOSTICS,
  GENRES,
  GLOSSARY_TERMS,
  type ChannelId,
  type GenreId,
} from '@/lib/audioChainData'
import SignalVisualizer from '@/components/SignalVisualizer'
import { STUDIO_CONFIG } from '@/lib/studioConfig'

const STORAGE_KEY = 'pduks_learned_steps_v1'

export default function CadenaPage() {
  const [activeTab, setActiveTab] = useState<ChannelId | 'diagnostico' | 'diccionario'>('master')
  const [genre, setGenre] = useState<GenreId>('general')
  const [learnedIds, setLearnedIds] = useState<string[]>([])
  const [highlightedStepId, setHighlightedStepId] = useState<string | null>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) setLearnedIds(parsed)
      }
    } catch {
      // Ignorar errores de almacenamiento local
    }
  }, [])

  const toggleLearned = (stepId: string) => {
    setLearnedIds((prev) => {
      const next = prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignorar
      }
      return next
    })
  }

  const jumpToStep = (channel: ChannelId, stepId: string) => {
    setActiveTab(channel)
    setHighlightedStepId(stepId)
    setTimeout(() => {
      const el = document.getElementById(stepId)
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 60)
  }

  const currentGenreObj = GENRES.find((g) => g.id === genre) || GENRES[0]
  const currentChannel = CHANNELS.find((c) => c.id === activeTab)
  const channelSteps = currentChannel
    ? CHAIN_STEPS.filter((s) => s.channel === currentChannel.id)
    : []

  const progressPct = Math.round((learnedIds.length / CHAIN_STEPS.length) * 100)

  const channelHex: Record<ChannelId, string> = {
    master: '#60a5fa',
    vocal: '#a882f8',
    beat: '#fb923c',
  }

  return (
    <main>
      {/* Cabecera editorial Wannaclap */}
      <section className="pad-sm" style={{ borderBottom: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="sec-head" style={{ marginBottom: 0 }}>
            <div style={{ maxWidth: '680px' }}>
              <p className="kicker">RECURSO GRATUITO · PARA ARTISTAS QUE GRABAN EN CASA</p>
              <h1 className="head-lg" style={{ marginBottom: '16px' }}>
                Guía gratis: mezclá tu voz con un <em className="ttl-em">beat de YouTube.</em>
              </h1>
              <p className="lead" style={{ fontSize: '1rem' }}>
                Una herramienta gratuita creada en El Vértice Estudio para que cualquier artista pueda entender cómo editar su voz según su género, qué hacerle a un beat descargado en MP3 (en Ableton, FL Studio o el programa que uses) y lograr que todo suene junto y prolijo para sacar tu tema o presentar una maqueta profesional.
              </p>
            </div>

            <div
              className="surface-card"
              style={{ padding: '18px 22px', minWidth: '240px' }}
              aria-label="Tu progreso en la cadena"
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '11px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  marginBottom: '8px',
                }}
              >
                <span style={{ color: 'var(--gray)' }}>Progreso</span>
                <span style={{ fontWeight: 700, color: 'var(--white)' }}>
                  {learnedIds.length}/{CHAIN_STEPS.length} ({progressPct}%)
                </span>
              </div>
              <div
                style={{
                  height: '4px',
                  background: 'var(--panel)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${progressPct}%`,
                    height: '100%',
                    background: 'var(--acc)',
                    transition: 'width 0.2s ease',
                  }}
                />
              </div>
              <p style={{ margin: '8px 0 0', fontSize: '0.75rem', color: 'var(--gray-2)' }}>
                Guardado en tu navegador
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap" style={{ paddingBlock: '2.5rem 4rem' }}>
        {/* Barra de control de canales y estilos */}
        <div
          className="surface-card"
          style={{
            padding: '1rem 1.25rem',
            marginBottom: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <div
            role="tablist"
            aria-label="Secciones de la cadena de audio"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
          >
            {CHANNELS.map((ch) => {
              const active = activeTab === ch.id
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(ch.id)}
                  style={{
                    padding: '10px 16px',
                    borderRadius: 'var(--radius-xs)',
                    border: `1px solid ${active ? ch.accentVar : 'var(--line)'}`,
                    background: active ? 'var(--panel)' : 'transparent',
                    color: active ? 'var(--white)' : 'var(--gray)',
                    fontWeight: 600,
                    fontSize: '11.5px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {ch.label}
                </button>
              )
            })}

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'diagnostico'}
              onClick={() => setActiveTab('diagnostico')}
              style={{
                padding: '10px 16px',
                borderRadius: 'var(--radius-xs)',
                border: `1px solid ${
                  activeTab === 'diagnostico' ? 'var(--acc)' : 'var(--line)'
                }`,
                background: activeTab === 'diagnostico' ? 'var(--panel)' : 'transparent',
                color: activeTab === 'diagnostico' ? 'var(--white)' : 'var(--gray)',
                fontWeight: 600,
                fontSize: '11.5px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              ¿Qué suena mal?
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'diccionario'}
              onClick={() => setActiveTab('diccionario')}
              style={{
                padding: '10px 16px',
                borderRadius: 'var(--radius-xs)',
                border: `1px solid ${
                  activeTab === 'diccionario' ? 'var(--acc)' : 'var(--line)'
                }`,
                background: activeTab === 'diccionario' ? 'var(--panel)' : 'transparent',
                color: activeTab === 'diccionario' ? 'var(--white)' : 'var(--gray)',
                fontWeight: 600,
                fontSize: '11.5px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              Palabras básicas
            </button>
          </div>

          {currentChannel && (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                paddingTop: '0.85rem',
                borderTop: '1px solid var(--line)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
                <span
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--gray-2)',
                    marginRight: '0.4rem',
                  }}
                >
                  Estilo:
                </span>
                {GENRES.map((g) => {
                  const selected = genre === g.id
                  return (
                    <button
                      key={g.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setGenre(g.id)}
                      style={{
                        padding: '5px 12px',
                        borderRadius: 'var(--radius-xs)',
                        border: `1px solid ${selected ? 'var(--acc-border)' : 'var(--line)'}`,
                        background: selected ? 'var(--acc-soft)' : 'transparent',
                        color: selected ? 'var(--white)' : 'var(--gray)',
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                      }}
                    >
                      {g.label}
                    </button>
                  )
                })}
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--gray-2)' }}>
                {currentGenreObj.hint}
              </span>
            </div>
          )}
        </div>

        {/* VISTA DE CANAL (CAPA 1 + CAPA 2) */}
        {currentChannel && (
          <section aria-label={currentChannel.shortTitle}>
            <div
              className="surface-subtle"
              style={{
                padding: '1.25rem 1.4rem',
                marginBottom: '1.5rem',
                borderLeft: `2px solid ${channelHex[currentChannel.id]}`,
              }}
            >
              <p style={{ margin: '0 0 0.85rem', fontSize: '0.95rem', color: 'var(--lead)' }}>
                {currentChannel.intro}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
                {channelSteps.map((s, idx) => (
                  <div key={s.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                    <a
                      href={`#${s.id}`}
                      style={{
                        fontSize: '0.78rem',
                        padding: '0.28rem 0.65rem',
                        borderRadius: 'var(--radius-xs)',
                        background: 'var(--black-2)',
                        border: '1px solid var(--line)',
                        textDecoration: 'none',
                        color: learnedIds.includes(s.id) ? 'var(--ok)' : 'var(--gray)',
                      }}
                    >
                      0{idx + 1}. {s.simpleTitle}
                    </a>
                    {idx < channelSteps.length - 1 && (
                      <span style={{ color: 'var(--gray-2)', fontSize: '0.8rem' }} aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gap: '1.25rem' }}>
              {channelSteps.map((step) => {
                const isLearned = learnedIds.includes(step.id)
                const isHighlighted = highlightedStepId === step.id
                const accent = channelHex[step.channel]

                return (
                  <article
                    key={step.id}
                    id={step.id}
                    className="surface-card"
                    style={{
                      padding: 'clamp(1.35rem, 3vw, 2rem)',
                      borderColor: isHighlighted ? accent : undefined,
                      transition: 'border-color 0.25s ease',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '0.75rem',
                        marginBottom: '0.9rem',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.55rem',
                            flexWrap: 'wrap',
                            marginBottom: '0.35rem',
                          }}
                        >
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                              letterSpacing: '0.22em',
                              color: accent,
                            }}
                          >
                            {step.orderLabel}
                          </span>
                          <span style={{ color: 'var(--gray-2)', fontSize: '0.75rem' }}>·</span>
                          <span style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>
                            {step.toolCategory}
                          </span>
                        </div>
                        <h2 className="head-md" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.55rem)' }}>
                          {step.simpleTitle}
                        </h2>
                      </div>

                      <button
                        type="button"
                        aria-pressed={isLearned}
                        onClick={() => toggleLearned(step.id)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: 'var(--radius-xs)',
                          border: `1px solid ${
                            isLearned ? 'rgba(52, 211, 153, 0.45)' : 'var(--line-2)'
                          }`,
                          background: isLearned ? 'var(--ok-soft)' : 'transparent',
                          color: isLearned ? '#6ee7b7' : 'var(--gray)',
                          fontSize: '11px',
                          fontWeight: 600,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                        }}
                      >
                        {isLearned ? '✓ Comprendido' : 'Marcar comprendido'}
                      </button>
                    </div>

                    <p
                      style={{
                        margin: '0 0 1.15rem',
                        fontSize: '0.96rem',
                        color: 'var(--lead)',
                        lineHeight: 1.65,
                      }}
                    >
                      {step.humanSummary}
                    </p>

                    <SignalVisualizer visual={step.visual} genre={genre} accentColor={accent} />

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                        gap: '1px',
                        background: 'var(--line)',
                        border: '1px solid var(--line)',
                        marginTop: '1.1rem',
                      }}
                    >
                      <div style={{ padding: '0.9rem 1.05rem', background: 'var(--black)', fontSize: '0.86rem' }}>
                        <strong
                          style={{
                            display: 'block',
                            fontSize: '10.5px',
                            letterSpacing: '0.18em',
                            textTransform: 'uppercase',
                            color: 'var(--white)',
                            marginBottom: '0.3rem',
                          }}
                        >
                          Si falta este paso
                        </strong>
                        <span style={{ color: 'var(--gray)' }}>{step.ifMissing}</span>
                      </div>

                      <div style={{ padding: '0.9rem 1.05rem', background: 'var(--black)', fontSize: '0.86rem' }}>
                        <strong
                          style={{
                            display: 'block',
                            fontSize: '10.5px',
                            letterSpacing: '0.18em',
                            textTransform: 'uppercase',
                            color: 'var(--white)',
                            marginBottom: '0.3rem',
                          }}
                        >
                          Si te pasás de rosca
                        </strong>
                        <span style={{ color: 'var(--gray)' }}>{step.ifTooMuch}</span>
                      </div>
                    </div>

                    <details className="tech-disclosure">
                      <summary>
                        Parámetros técnicos y plugins ({currentGenreObj.label})
                      </summary>

                      <div style={{ paddingTop: '1rem', display: 'grid', gap: '0.9rem' }}>
                        <div
                          style={{
                            overflowX: 'auto',
                            border: '1px solid var(--line)',
                            borderRadius: 'var(--radius-xs)',
                          }}
                        >
                          <table
                            style={{
                              width: '100%',
                              borderCollapse: 'collapse',
                              fontSize: '0.84rem',
                            }}
                          >
                            <thead>
                              <tr style={{ background: 'var(--panel)', textAlign: 'left' }}>
                                <th style={{ padding: '0.65rem 0.85rem', color: 'var(--gray)' }}>
                                  Parámetro
                                </th>
                                <th style={{ padding: '0.65rem 0.85rem', color: 'var(--white)' }}>
                                  Referencia ({currentGenreObj.label})
                                </th>
                                <th style={{ padding: '0.65rem 0.85rem', color: 'var(--gray)' }}>
                                  Criterio
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {step.params.map((p) => (
                                <tr key={p.name} style={{ borderTop: '1px solid var(--line)' }}>
                                  <td style={{ padding: '0.65rem 0.85rem', fontWeight: 600 }}>
                                    {p.name}
                                  </td>
                                  <td
                                    style={{
                                      padding: '0.65rem 0.85rem',
                                      fontWeight: 700,
                                      color: 'var(--acc)',
                                      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                                    }}
                                  >
                                    {p.values[genre]}
                                  </td>
                                  <td style={{ padding: '0.65rem 0.85rem', color: 'var(--gray)' }}>
                                    {p.why}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                            gap: '0.75rem',
                            fontSize: '0.83rem',
                          }}
                        >
                          <div className="surface-subtle" style={{ padding: '0.8rem 0.95rem' }}>
                            <strong style={{ color: 'var(--white)', display: 'block', marginBottom: '0.2rem' }}>
                              Alternativas gratuitas / nativas:
                            </strong>
                            <span style={{ color: 'var(--gray)' }}>{step.freePlugins}</span>
                          </div>
                          <div className="surface-subtle" style={{ padding: '0.8rem 0.95rem' }}>
                            <strong style={{ color: 'var(--white)', display: 'block', marginBottom: '0.2rem' }}>
                              Estándar de estudio profesional:
                            </strong>
                            <span style={{ color: 'var(--gray)' }}>{step.studioPlugins}</span>
                          </div>
                        </div>
                      </div>
                    </details>
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {/* DIAGNÓSTICO RÁPIDO */}
        {activeTab === 'diagnostico' && (
          <section aria-label="Diagnóstico auditivo rápido">
            <p style={{ color: 'var(--gray)', marginTop: 0, marginBottom: '1.25rem', fontSize: '0.95rem' }}>
              Identificá el síntoma que escuchás en tu maqueta para saltar directo al eslabón de la cadena que lo resuelve.
            </p>
            <div className="hairline-grid">
              {DIAGNOSTICS.map((d, idx) => (
                <article key={d.id} className="hairline-cell">
                  <div>
                    <div className="cell-index" style={{ marginBottom: '12px' }}>
                      SÍNTOMA 0{idx + 1}
                    </div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, margin: '0 0 8px' }}>
                      {d.symptom}
                    </h2>
                    <p style={{ fontSize: '0.84rem', color: 'var(--gray-2)', marginBottom: '10px' }}>
                      {d.everydayDescription}
                    </p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--lead)' }}>{d.quickFix}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => jumpToStep(d.targetChannel, d.targetStepId)}
                    className="btn-ghost"
                    style={{ width: '100%', justifyContent: 'space-between', fontSize: '11px' }}
                  >
                    <span>{d.targetStepLabel}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* DICCIONARIO SIMPLE */}
        {activeTab === 'diccionario' && (
          <section aria-label="Palabras básicas explicadas en simple">
            <p style={{ color: 'var(--gray)', marginTop: 0, marginBottom: '1.25rem', fontSize: '0.95rem' }}>
              Los 6 conceptos esenciales de cualquier estudio explicados sin tecnicismos.
            </p>
            <div className="hairline-grid">
              {GLOSSARY_TERMS.map((item, idx) => (
                <article key={item.term} className="hairline-cell">
                  <div>
                    <div className="cell-index" style={{ marginBottom: '10px' }}>
                      0{idx + 1} · CONCEPTO
                    </div>
                    <h3>{item.term}</h3>
                    <p style={{ color: 'var(--lead)', marginBottom: '10px' }}>{item.plainMeaning}</p>
                    <p style={{ fontSize: '0.82rem' }}>{item.example}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* CTA al estudio de Pato */}
        <aside
          className="surface-card"
          style={{
            marginTop: '3rem',
            padding: 'clamp(1.6rem, 3.5vw, 2.25rem)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            borderColor: 'var(--acc-border)',
          }}
        >
          <div style={{ maxWidth: '580px' }}>
            <p className="kicker" style={{ marginBottom: '8px' }}>
              DEL CONCEPTO AL ESTUDIO REAL
            </p>
            <h2 className="head-md" style={{ marginBottom: '6px' }}>
              ¿Querés cerrar tu canción en el estudio de {STUDIO_CONFIG.producerName}?
            </h2>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--gray)' }}>
              Revisá tu mezcla 1 a 1 con {STUDIO_CONFIG.producerShortName}, grabá con músicos en sala o encargá la mezcla y el mastering final.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <AppLink href="/" className="btn-ghost">
              Ver proyectos del estudio
            </AppLink>
            <AppLink href="/estudio#reservar" className="btn-accent">
              <span>Pedir presupuesto</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </AppLink>
          </div>
        </aside>
      </div>
    </main>
  )
}
