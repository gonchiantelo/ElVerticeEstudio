'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createBrowserClient } from '@supabase/ssr'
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
  const [isLogged, setIsLogged] = useState(false)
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

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (url && key) {
      const supabase = createBrowserClient(url, key)
      supabase.auth.getUser().then(({ data }) => {
        setIsLogged(Boolean(data.user))
      })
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
    vocal: '#a78bfa',
    beat: '#fb923c',
  }

  return (
    <main className="container-clean" style={{ paddingBlock: '2.5rem' }}>
      {/* Encabezado minimalista */}
      <header style={{ marginBottom: '2rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1rem',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <p
              style={{
                margin: '0 0 0.35rem',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
              }}
            >
              Guía interactiva paso a paso
            </p>
            <h1
              style={{
                fontSize: 'clamp(1.75rem, 3.5vw, 2.35rem)',
                fontWeight: 850,
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
                margin: '0 0 0.6rem',
              }}
            >
              Entendé la Cadena de Audio sin complicarte
            </h1>
            <p style={{ margin: 0, color: 'var(--text-2)', fontSize: '0.98rem' }}>
              Cada etapa explicada primero en palabras simples: qué hace en tu canción y cómo suena.
              Si ya usás un programa de producción, desplegá los valores técnicos debajo de cada paso.
            </p>
          </div>

          {/* Progreso sutil */}
          <div
            className="surface-card"
            style={{ padding: '0.85rem 1.1rem', minWidth: '220px' }}
            aria-label="Tu progreso en la cadena"
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.8rem',
                marginBottom: '0.4rem',
              }}
            >
              <span style={{ color: 'var(--text-2)' }}>Pasos comprendidos</span>
              <span style={{ fontWeight: 700 }}>
                {learnedIds.length}/{CHAIN_STEPS.length} ({progressPct}%)
              </span>
            </div>
            <div
              style={{
                height: '6px',
                borderRadius: '999px',
                background: 'var(--bg-2)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${progressPct}%`,
                  height: '100%',
                  background: 'var(--ok)',
                  transition: 'width 0.2s ease',
                }}
              />
            </div>
            {!isLogged && learnedIds.length > 0 && (
              <p style={{ margin: '0.45rem 0 0', fontSize: '0.74rem', color: 'var(--text-3)' }}>
                Guardado en este navegador ·{' '}
                <Link href="/register?next=/cadena" style={{ color: '#ddd6fe' }}>
                  Crear cuenta gratis
                </Link>
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Navegación principal de la herramienta */}
      <div
        className="surface-card"
        style={{
          padding: '0.9rem 1rem',
          marginBottom: '1.75rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.9rem',
        }}
      >
        <div
          role="tablist"
          aria-label="Secciones de la cadena de audio"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}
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
                  padding: '0.55rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${active ? ch.accentVar : 'var(--border)'}`,
                  background: active ? 'var(--bg-2)' : 'transparent',
                  color: active ? 'var(--text-1)' : 'var(--text-2)',
                  fontWeight: active ? 700 : 500,
                  fontSize: '0.88rem',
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
              padding: '0.55rem 1rem',
              borderRadius: 'var(--radius-md)',
              border: `1px solid ${
                activeTab === 'diagnostico' ? 'var(--border-strong)' : 'var(--border)'
              }`,
              background: activeTab === 'diagnostico' ? 'var(--bg-2)' : 'transparent',
              color: activeTab === 'diagnostico' ? 'var(--text-1)' : 'var(--text-2)',
              fontWeight: activeTab === 'diagnostico' ? 700 : 500,
              fontSize: '0.88rem',
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            ¿Qué suena mal? (Diagnóstico)
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'diccionario'}
            onClick={() => setActiveTab('diccionario')}
            style={{
              padding: '0.55rem 1rem',
              borderRadius: 'var(--radius-md)',
              border: `1px solid ${
                activeTab === 'diccionario' ? 'var(--border-strong)' : 'var(--border)'
              }`,
              background: activeTab === 'diccionario' ? 'var(--bg-2)' : 'transparent',
              color: activeTab === 'diccionario' ? 'var(--text-1)' : 'var(--text-2)',
              fontWeight: activeTab === 'diccionario' ? 700 : 500,
              fontSize: '0.88rem',
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            Palabras básicas
          </button>
        </div>

        {/* Selector de género (solo visible cuando estamos viendo un canal de la cadena) */}
        {currentChannel && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              paddingTop: '0.75rem',
              borderTop: '1px solid var(--border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-3)', marginRight: '0.35rem' }}>
                Adaptar gráficos y valores al estilo:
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
                      padding: '0.3rem 0.75rem',
                      borderRadius: '999px',
                      border: `1px solid ${selected ? 'var(--accent-border)' : 'var(--border)'}`,
                      background: selected ? 'var(--accent-soft)' : 'transparent',
                      color: selected ? '#ede9fe' : 'var(--text-2)',
                      fontSize: '0.78rem',
                      fontWeight: selected ? 650 : 500,
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    {g.label}
                  </button>
                )
              })}
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-3)' }}>
              {currentGenreObj.hint}
            </span>
          </div>
        )}
      </div>

      {/* ═══════════════ VISTA DE CANAL (CAPA 1 + CAPA 2) ═══════════════ */}
      {currentChannel && (
        <section aria-label={currentChannel.shortTitle}>
          {/* Resumen visual de la ruta */}
          <div
            className="surface-subtle"
            style={{
              padding: '1.15rem 1.35rem',
              marginBottom: '1.5rem',
              borderLeft: `3px solid ${channelHex[currentChannel.id]}`,
            }}
          >
            <p style={{ margin: '0 0 0.75rem', fontSize: '0.93rem', color: 'var(--text-1)' }}>
              {currentChannel.intro}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.4rem' }}>
              {channelSteps.map((s, idx) => (
                <div key={s.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <a
                    href={`#${s.id}`}
                    style={{
                      fontSize: '0.78rem',
                      padding: '0.25rem 0.65rem',
                      borderRadius: '999px',
                      background: 'var(--bg-1)',
                      border: '1px solid var(--border)',
                      textDecoration: 'none',
                      color: learnedIds.includes(s.id) ? 'var(--ok)' : 'var(--text-2)',
                    }}
                  >
                    {idx + 1}. {s.simpleTitle}
                  </a>
                  {idx < channelSteps.length - 1 && (
                    <span style={{ color: 'var(--text-3)', fontSize: '0.8rem' }} aria-hidden="true">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Tarjetas paso a paso */}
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
                    padding: 'clamp(1.25rem, 3vw, 1.75rem)',
                    borderColor: isHighlighted ? accent : undefined,
                    transition: 'border-color 0.25s ease',
                  }}
                >
                  {/* Cabecera del paso */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '0.75rem',
                      marginBottom: '0.85rem',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.3rem' }}>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            color: accent,
                          }}
                        >
                          {step.orderLabel}
                        </span>
                        <span style={{ color: 'var(--text-3)', fontSize: '0.75rem' }}>·</span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-2)' }}>
                          {step.toolCategory}
                        </span>
                      </div>
                      <h2 style={{ fontSize: '1.3rem', fontWeight: 800, margin: 0 }}>
                        {step.simpleTitle}
                      </h2>
                    </div>

                    <button
                      type="button"
                      aria-pressed={isLearned}
                      onClick={() => toggleLearned(step.id)}
                      style={{
                        padding: '0.4rem 0.8rem',
                        borderRadius: '999px',
                        border: `1px solid ${
                          isLearned ? 'rgba(52, 211, 153, 0.45)' : 'var(--border)'
                        }`,
                        background: isLearned ? 'var(--ok-soft)' : 'transparent',
                        color: isLearned ? '#6ee7b7' : 'var(--text-2)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                      }}
                    >
                      {isLearned ? '✓ Comprendido' : 'Marcar comprendido'}
                    </button>
                  </div>

                  {/* CAPA 1: Explicación humana + Visualizador + Cómo escuchar */}
                  <p
                    style={{
                      margin: '0 0 1.1rem',
                      fontSize: '0.96rem',
                      color: 'var(--text-1)',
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
                      gap: '0.75rem',
                      marginTop: '1rem',
                    }}
                  >
                    <div
                      style={{
                        padding: '0.8rem 0.95rem',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(255, 255, 255, 0.025)',
                        border: '1px solid var(--border)',
                        fontSize: '0.85rem',
                      }}
                    >
                      <strong style={{ display: 'block', color: 'var(--text-1)', marginBottom: '0.2rem' }}>
                        Si falta este paso:
                      </strong>
                      <span style={{ color: 'var(--text-2)' }}>{step.ifMissing}</span>
                    </div>

                    <div
                      style={{
                        padding: '0.8rem 0.95rem',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(255, 255, 255, 0.025)',
                        border: '1px solid var(--border)',
                        fontSize: '0.85rem',
                      }}
                    >
                      <strong style={{ display: 'block', color: 'var(--text-1)', marginBottom: '0.2rem' }}>
                        Si te pasás de rosca:
                      </strong>
                      <span style={{ color: 'var(--text-2)' }}>{step.ifTooMuch}</span>
                    </div>
                  </div>

                  {/* CAPA 2: Desplegable opcional con parámetros técnicos por género y plugins */}
                  <details className="tech-disclosure">
                    <summary>
                      Ver parámetros técnicos y plugins ({currentGenreObj.label})
                    </summary>

                    <div style={{ paddingTop: '1rem', display: 'grid', gap: '0.9rem' }}>
                      <div
                        style={{
                          overflowX: 'auto',
                          border: '1px solid var(--border)',
                          borderRadius: 'var(--radius-md)',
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
                            <tr style={{ background: 'var(--bg-2)', textAlign: 'left' }}>
                              <th style={{ padding: '0.65rem 0.85rem', color: 'var(--text-2)' }}>
                                Parámetro
                              </th>
                              <th style={{ padding: '0.65rem 0.85rem', color: 'var(--text-1)' }}>
                                Punto de partida ({currentGenreObj.label})
                              </th>
                              <th style={{ padding: '0.65rem 0.85rem', color: 'var(--text-2)' }}>
                                Por qué funciona
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {step.params.map((p) => (
                              <tr key={p.name} style={{ borderTop: '1px solid var(--border)' }}>
                                <td style={{ padding: '0.65rem 0.85rem', fontWeight: 600 }}>
                                  {p.name}
                                </td>
                                <td
                                  style={{
                                    padding: '0.65rem 0.85rem',
                                    fontWeight: 700,
                                    color: '#6ee7b7',
                                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                                  }}
                                >
                                  {p.values[genre]}
                                </td>
                                <td style={{ padding: '0.65rem 0.85rem', color: 'var(--text-2)' }}>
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
                          fontSize: '0.82rem',
                        }}
                      >
                        <div className="surface-subtle" style={{ padding: '0.75rem 0.9rem' }}>
                          <strong style={{ color: 'var(--text-1)', display: 'block', marginBottom: '0.2rem' }}>
                            Para empezar gratis / nativo:
                          </strong>
                          <span style={{ color: 'var(--text-2)' }}>{step.freePlugins}</span>
                        </div>
                        <div className="surface-subtle" style={{ padding: '0.75rem 0.9rem' }}>
                          <strong style={{ color: 'var(--text-1)', display: 'block', marginBottom: '0.2rem' }}>
                            Estándar en estudios profesionales:
                          </strong>
                          <span style={{ color: 'var(--text-2)' }}>{step.studioPlugins}</span>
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

      {/* ═══════════════ VISTA DIAGNÓSTICO RÁPIDO ═══════════════ */}
      {activeTab === 'diagnostico' && (
        <section aria-label="Diagnóstico auditivo rápido">
          <p style={{ color: 'var(--text-2)', marginTop: 0, marginBottom: '1.25rem', fontSize: '0.95rem' }}>
            Buscá lo que sentís al escuchar tu canción. Cada síntoma te lleva directo a la herramienta exacta de la cadena que lo corrige.
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1rem',
            }}
          >
            {DIAGNOSTICS.map((d) => (
              <article
                key={d.id}
                className="surface-card"
                style={{
                  padding: '1.35rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <h2 style={{ fontSize: '1.08rem', fontWeight: 750, margin: '0 0 0.4rem' }}>
                    {d.symptom}
                  </h2>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-3)', margin: '0 0 0.8rem' }}>
                    {d.everydayDescription}
                  </p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-1)', margin: 0 }}>
                    {d.quickFix}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => jumpToStep(d.targetChannel, d.targetStepId)}
                  className="btn-ghost"
                  style={{ width: '100%', justifyContent: 'space-between', fontSize: '0.84rem' }}
                >
                  <span>{d.targetStepLabel}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ═══════════════ VISTA DICCIONARIO SIMPLE ═══════════════ */}
      {activeTab === 'diccionario' && (
        <section aria-label="Palabras básicas explicadas en simple">
          <p style={{ color: 'var(--text-2)', marginTop: 0, marginBottom: '1.25rem', fontSize: '0.95rem' }}>
            Las 6 palabras que aparecen en todos los programas de música, traducidas al castellano de todos los días.
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '1rem',
            }}
          >
            {GLOSSARY_TERMS.map((item) => (
              <article key={item.term} className="surface-card" style={{ padding: '1.3rem' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 0.35rem', color: '#ddd6fe' }}>
                  {item.term}
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-1)', margin: '0 0 0.65rem' }}>
                  {item.plainMeaning}
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-2)', margin: 0 }}>
                  {item.example}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Puente limpio hacia Cápsulas y Estudio de Pato */}
      <aside
        className="surface-card"
        style={{
          marginTop: '2.5rem',
          padding: '1.6rem 1.75rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.25rem',
          borderColor: 'var(--accent-border)',
        }}
      >
        <div style={{ maxWidth: '580px' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.3rem' }}>
            ¿Querés escucharlo aplicado a una canción real o trabajar tu tema con {STUDIO_CONFIG.producerShortName}?
          </h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-2)' }}>
            Mirá las cápsulas en video del estudio o agendá una sesión 1 a 1 para revisar tu mezcla o encargar el mastering final.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
          <Link href="/estudio#capsulas" className="btn-ghost">
            Ver cápsulas en video
          </Link>
          <Link href="/estudio#reservar" className="btn-primary">
            Trabajar con {STUDIO_CONFIG.producerShortName}
          </Link>
        </div>
      </aside>
    </main>
  )
}
