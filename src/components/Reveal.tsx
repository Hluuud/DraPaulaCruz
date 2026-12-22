import { type CSSProperties, type ElementType, type ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type Props = {
  as?: ElementType
  delay?: number
  className?: string
  children: ReactNode
  style?: CSSProperties
} & Record<string, unknown>

/** Envolve conteúdo com a entrada suave ao rolar a página. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, style, ...rest }: Props) {
  const [ref, inView] = useInView<HTMLElement>()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`.trim()}
      style={{ ...style, '--delay': `${delay}s` } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Título com revelação linha a linha. Cada item de `lines` vira uma linha. */
export function RevealTitle({
  as: Tag = 'h2',
  lines,
  className = '',
  id,
  baseDelay = 0,
}: {
  as?: ElementType
  lines: string[]
  className?: string
  id?: string
  baseDelay?: number
}) {
  const [ref, inView] = useInView<HTMLElement>()
  return (
    <Tag ref={ref} id={id} className={`${className} ${inView ? 'is-visible' : ''}`.trim()}>
      {lines.map((line, i) => (
        <span className="line-mask" key={i}>
          <span style={{ '--delay': `${baseDelay + i * 0.09}s` } as CSSProperties}>{line}</span>
        </span>
      ))}
    </Tag>
  )
}
