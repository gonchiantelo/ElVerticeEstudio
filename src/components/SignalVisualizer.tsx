'use client'

import type { GenreId, VisualSpec } from '@/lib/audioChainData'

function freqToX(freq: number, width: number) {
  const minLog = Math.log10(20)
  const maxLog = Math.log10(20000)
  const clamped = Math.max(20, Math.min(20000, freq))
  return ((Math.log10(clamped) - minLog) / (maxLog - minLog)) * width
}

function dbToY(db: number, height: number) {
  const mid = height / 2
  const clamped = Math.max(-10, Math.min(10, db))
  return mid - (clamped / 10) * (height * 0.38)
}

export default function SignalVisualizer({
  visual,
  genre,
  accentColor,
}: {
  visual: VisualSpec
  genre: GenreId
  accentColor: string
}) {
  const W = 560
  const H = 132

  if (visual.kind === 'eq') {
    const bands = visual.bandsByGenre[genre] || visual.bandsByGenre.general
    const sampleCount = 90
    const points: Array<{ x: number; y: number }> = []

    for (let i = 0; i <= sampleCount; i++) {
      const ratio = i / sampleCount
      const freq = Math.pow(10, Math.log10(20) + ratio * (Math.log10(20000) - Math.log10(20)))
      let totalDb = 0

      for (const b of bands) {
        if (b.type === 'lowcut' && freq < b.freq) {
          const oct = Math.log2(b.freq / freq)
          totalDb -= Math.min(10, oct * 4.2)
        } else if (b.type === 'bell') {
          const dist = Math.log10(freq / b.freq) * 2.4
          totalDb += b.gain * Math.exp(-dist * dist)
        } else if (b.type === 'highshelf') {
          const t = Math.max(0, Math.min(1, (Math.log10(freq) - Math.log10(b.freq * 0.45)) / 0.65))
          totalDb += b.gain * t
        } else if (b.type === 'lowshelf') {
          const t = Math.max(0, Math.min(1, (Math.log10(b.freq * 2.2) - Math.log10(freq)) / 0.65))
          totalDb += b.gain * t
        }
      }

      points.push({ x: ratio * W, y: dbToY(totalDb, H) })
    }

    const linePath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
    const areaPath = `${linePath} L ${W} ${H / 2} L 0 ${H / 2} Z`

    return (
      <div
        className="surface-subtle"
        style={{ padding: '0.75rem 0.9rem', overflow: 'hidden' }}
        aria-label="Gráfico visual de ecualización"
      >
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Zonas humanas */}
          {[
            { f: 60, lbl: 'Graves (peso)' },
            { f: 300, lbl: 'Barro / cuerpo' },
            { f: 3000, lbl: 'Presencia voz' },
            { f: 11000, lbl: 'Aire / brillo' },
          ].map((z) => {
            const x = freqToX(z.f, W)
            return (
              <g key={z.lbl}>
                <line x1={x} y1={10} x2={x} y2={H - 22} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <text x={x} y={H - 7} fill="rgba(255,255,255,0.42)" fontSize="10" textAnchor="middle">
                  {z.lbl}
                </text>
              </g>
            )
          })}

          {/* Línea central 0 dB */}
          <line x1={0} y1={H / 2} x2={W} y2={H / 2} stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <text x={8} y={H / 2 - 5} fill="rgba(255,255,255,0.38)" fontSize="9.5">
            0 dB (sin cambio)
          </text>

          <path d={areaPath} fill={accentColor} fillOpacity="0.14" />
          <path d={linePath} fill="none" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />

          {/* Nodos activos */}
          {bands.map((b, idx) => {
            const cx = freqToX(b.freq, W)
            const cy = b.type === 'lowcut' ? H / 2 + 8 : dbToY(b.gain, H)
            return (
              <g key={idx}>
                <circle cx={cx} cy={cy} r={5} fill="#090a0f" stroke={accentColor} strokeWidth="2.2" />
                {b.label && (
                  <text
                    x={Math.max(42, Math.min(W - 45, cx))}
                    y={b.gain >= 0 && b.type !== 'lowcut' ? Math.max(15, cy - 10) : Math.min(H - 26, cy + 17)}
                    fill="#f3f5fb"
                    fontSize="10.5"
                    fontWeight="600"
                    textAnchor="middle"
                  >
                    {b.label}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>
    )
  }

  if (visual.kind === 'compressor') {
    const cfg = visual.byGenre[genre] || visual.byGenre.general
    const bars = [0.35, 0.52, 0.92, 0.44, 0.85, 0.38, 0.96, 0.5, 0.78, 0.42, 0.88, 0.48]
    const threshNorm = Math.max(0.42, Math.min(0.72, 1 + cfg.threshold / 42))

    return (
      <div className="surface-subtle" style={{ padding: '0.85rem 1rem' }} aria-label="Gráfico visual de compresión">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-2)', marginBottom: '0.35rem' }}>
          <span>Antes vs. Después de nivelar</span>
          <span style={{ color: '#f3f5fb', fontWeight: 600 }}>Control sugerido: {cfg.reductionLabel}</span>
        </div>
        <svg viewBox={`0 0 ${W} 96`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line
            x1={0}
            y1={96 - threshNorm * 80}
            x2={W}
            y2={96 - threshNorm * 80}
            stroke="rgba(251, 191, 36, 0.6)"
            strokeDasharray="4 4"
          />
          <text x={8} y={96 - threshNorm * 80 - 5} fill="#fbbf24" fontSize="10">
            Umbral ({cfg.threshold} dB) — controla lo que pasa esta línea
          </text>

          {bars.map((v, idx) => {
            const groupX = 24 + idx * 43
            const rawH = v * 78
            const over = Math.max(0, v - threshNorm)
            const compVal = v <= threshNorm ? v : threshNorm + over / cfg.ratio
            const compH = Math.min(78, (compVal + 0.08) * 78)

            return (
              <g key={idx}>
                {/* Pico original */}
                <rect
                  x={groupX}
                  y={88 - rawH}
                  width={12}
                  height={rawH}
                  rx={3}
                  fill="rgba(255,255,255,0.16)"
                />
                {/* Señal nivelada */}
                <rect
                  x={groupX + 15}
                  y={88 - compH}
                  width={12}
                  height={compH}
                  rx={3}
                  fill={accentColor}
                />
              </g>
            )
          })}
        </svg>
        <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.74rem', color: 'var(--text-3)', marginTop: '0.2rem' }}>
          <span>▪ Gris: picos desparejos originales</span>
          <span style={{ color: 'var(--text-2)' }}>▪ Color: volumen parejo y controlado (Ratio {cfg.ratio}:1)</span>
        </div>
      </div>
    )
  }

  if (visual.kind === 'pitch') {
    const cfg = visual.byGenre[genre] || visual.byGenre.general
    const rawPts: string[] = []
    const tunedPts: string[] = []

    for (let i = 0; i <= 70; i++) {
      const x = (i / 70) * W
      const stepNote = i < 24 ? 76 : i < 48 ? 42 : 60
      const wobble = Math.sin(i * 0.45) * 14 + Math.cos(i * 0.2) * 6
      const rawY = stepNote + wobble
      const tunedY = rawY + (stepNote - rawY) * cfg.snap
      rawPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${rawY.toFixed(1)}`)
      tunedPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${tunedY.toFixed(1)}`)
    }

    return (
      <div className="surface-subtle" style={{ padding: '0.85rem 1rem' }} aria-label="Gráfico visual de afinación">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-2)', marginBottom: '0.35rem' }}>
          <span>Voz cruda vs. Nota afinada</span>
          <span style={{ color: '#f3f5fb', fontWeight: 600 }}>Estilo: {cfg.speedLabel}</span>
        </div>
        <svg viewBox={`0 0 ${W} 106`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          {[42, 60, 76].map((ny, idx) => (
            <g key={ny}>
              <line x1={0} y1={ny} x2={W} y2={ny} stroke="rgba(255,255,255,0.09)" />
              <text x={6} y={ny - 4} fill="rgba(255,255,255,0.32)" fontSize="9.5">
                {['Nota aguda', 'Nota media', 'Nota grave'][idx]}
              </text>
            </g>
          ))}
          <path d={rawPts.join(' ')} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2" strokeDasharray="3 3" />
          <path d={tunedPts.join(' ')} fill="none" stroke={accentColor} strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </div>
    )
  }

  if (visual.kind === 'stereo') {
    const cfg = visual.byGenre[genre] || visual.byGenre.general
    const spread = (cfg.widthPct / 100) * 185

    return (
      <div className="surface-subtle" style={{ padding: '0.85rem 1rem' }} aria-label="Gráfico visual de campo estéreo">
        <svg viewBox={`0 0 ${W} 106`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          <text x={24} y={56} fill="rgba(255,255,255,0.4)" fontSize="10.5">
            Izquierda (L)
          </text>
          <text x={W - 24} y={56} fill="rgba(255,255,255,0.4)" fontSize="10.5" textAnchor="end">
            Derecha (R)
          </text>

          {/* Arco estéreo de agudos */}
          <ellipse
            cx={W / 2}
            cy={54}
            rx={spread}
            ry={38}
            fill={accentColor}
            fillOpacity="0.12"
            stroke={accentColor}
            strokeDasharray="4 3"
            strokeWidth="1.8"
          />
          <text x={W / 2} y={26} fill="var(--text-2)" fontSize="10" textAnchor="middle">
            Agudos y ambientes abiertos ({cfg.widthPct}%)
          </text>

          {/* Núcleo mono */}
          <circle cx={W / 2} cy={62} r={24} fill={accentColor} fillOpacity="0.3" stroke={accentColor} strokeWidth="2.2" />
          <text x={W / 2} y={65} fill="#f3f5fb" fontSize="10" fontWeight="700" textAnchor="middle">
            MONO
          </text>
          <text x={W / 2} y={99} fill="rgba(255,255,255,0.55)" fontSize="10" textAnchor="middle">
            Bajos (&lt; {cfg.monoBelowHz} Hz) y Voz principal firmes al centro
          </text>
        </svg>
      </div>
    )
  }

  if (visual.kind === 'space') {
    const cfg = visual.byGenre[genre] || visual.byGenre.general
    const tailWidth = Math.min(430, (cfg.decaySec / 2.5) * 420)

    return (
      <div className="surface-subtle" style={{ padding: '0.85rem 1rem' }} aria-label="Gráfico visual de reverb y espacio">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-2)', marginBottom: '0.35rem' }}>
          <span>{cfg.roomLabel}</span>
          <span style={{ color: '#f3f5fb', fontWeight: 600 }}>Cola de ambiente: {cfg.decaySec}s</span>
        </div>
        <svg viewBox={`0 0 ${W} 88`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Voz principal seca */}
          <rect x={22} y={14} width={16} height={60} rx={4} fill="#f3f5fb" />
          <text x={30} y={84} fill="#f3f5fb" fontSize="9.5" textAnchor="middle">
            Voz
          </text>

          {/* Pre-delay hueco limpio */}
          <text x={64} y={48} fill="rgba(255,255,255,0.45)" fontSize="9.5" textAnchor="middle">
            aire
          </text>

          {/* Cola de reverb */}
          <polygon
            points={`88,22 ${88 + tailWidth},72 88,72`}
            fill={accentColor}
            fillOpacity="0.28"
            stroke={accentColor}
            strokeWidth="1.8"
          />
          <text x={98} y={64} fill="#f3f5fb" fontSize="10">
            Estela suave detrás sin tapar la palabra ({cfg.decaySec} seg)
          </text>
        </svg>
      </div>
    )
  }

  if (visual.kind === 'limiter') {
    const cfg = visual.byGenre[genre] || visual.byGenre.general
    // Escala visual de -22 a -8 LUFS
    const pct = Math.max(25, Math.min(92, ((cfg.targetLufs + 24) / 16) * 100))

    return (
      <div className="surface-subtle" style={{ padding: '0.9rem 1rem' }} aria-label="Medidor visual de volumen final">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', marginBottom: '0.55rem' }}>
          <span style={{ color: 'var(--text-2)' }}>Volumen objetivo ({cfg.targetLufs} LUFS)</span>
          <span style={{ color: '#f3f5fb', fontWeight: 700 }}>{cfg.ceilingLabel}</span>
        </div>
        <div
          style={{
            position: 'relative',
            height: '22px',
            borderRadius: '999px',
            background: 'rgba(255,255,255,0.07)',
            overflow: 'hidden',
            border: '1px solid var(--border)',
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              borderRadius: '999px',
              background: `linear-gradient(90deg, ${accentColor}, #34d399)`,
              transition: 'width 0.25s ease',
            }}
          />
          <div
            title="Techo anti-distorsión (-1.0 dBTP)"
            style={{
              position: 'absolute',
              right: '6%',
              top: 0,
              bottom: 0,
              width: '2px',
              background: '#f87171',
            }}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', color: 'var(--text-3)', marginTop: '0.35rem' }}>
          <span>Mezcla baja (-20 LUFS)</span>
          <span>Streaming estándar (-14 LUFS)</span>
          <span style={{ color: '#fca5a5' }}>Techo seguro (-1.0 dBTP)</span>
        </div>
      </div>
    )
  }

  return null
}
