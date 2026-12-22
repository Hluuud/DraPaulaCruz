import type { Treatment } from '../content/site'

/*
 * Pequenas esculturas em "cerâmica" desenhadas em SVG: leves, nítidas e sem custo de WebGL.
 * Cada forma usa o mesmo sombreamento para parecer parte da mesma família do dente 3D.
 */

const paths: Record<Treatment['shape'], { d: string; tone: 'ceramic' | 'nude' }> = {
  pearl: { d: 'M60 22a38 38 0 1 1 0 76a38 38 0 1 1 0-76Z', tone: 'ceramic' },
  drop: { d: 'M60 16C72 38 92 54 92 74a32 32 0 0 1-64 0c0-20 20-36 32-58Z', tone: 'ceramic' },
  pebble: { d: 'M24 70c-4-22 14-42 40-44 24-2 36 14 34 34-2 22-20 36-42 36-16 0-30-10-32-26Z', tone: 'nude' },
  shell: { d: 'M60 24c22 0 38 18 38 40 0 18-10 32-38 32S22 82 22 64c0-22 16-40 38-40Z', tone: 'ceramic' },
  arch: { d: 'M30 96V58a30 30 0 0 1 60 0v38Z', tone: 'nude' },
  leaf: { d: 'M26 92C26 52 52 26 94 24c0 42-26 68-68 68Z', tone: 'ceramic' },
}

export function TreatmentShape({ shape, id }: { shape: Treatment['shape']; id: string }) {
  const { d, tone } = paths[shape]
  const g = `ts-g-${id}`
  const s = `ts-s-${id}`
  return (
    <svg className="treat-shape" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={g} cx="36%" cy="30%" r="78%">
          {tone === 'ceramic' ? (
            <>
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.5" stopColor="#f2ede5" />
              <stop offset="1" stopColor="#cfc0ad" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#efe6da" />
              <stop offset="0.55" stopColor="#d8c9b8" />
              <stop offset="1" stopColor="#a99a89" />
            </>
          )}
        </radialGradient>
        <radialGradient id={s} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#6f655c" stopOpacity="0.32" />
          <stop offset="1" stopColor="#6f655c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse className="treat-shape__shadow" cx="60" cy="110" rx="34" ry="5" fill={`url(#${s})`} />
      <g className="treat-shape__body">
        <path d={d} fill={`url(#${g})`} />
        <ellipse cx="46" cy="44" rx="9" ry="5" fill="#fff" opacity="0.7" transform="rotate(-25 46 44)" />
      </g>
    </svg>
  )
}
