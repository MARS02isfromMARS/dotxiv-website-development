import katex from 'katex'
import { Fragment, type ReactNode } from 'react'
import { anchorId } from './note-anchors'

const MACROS: Record<string, string> = {
  '\\dd': '\\mathrm{d}',
  '\\Hz': 'H_0',
  '\\Msun': '\\mathrm{M_\\odot}',
  '\\kms': '\\,\\mathrm{km\\,s^{-1}}',
  '\\kmsMpc': '\\,\\mathrm{km\\,s^{-1}\\,Mpc^{-1}}',
  '\\Mpc': '\\,\\mathrm{Mpc}',
  '\\Gpc': '\\,\\mathrm{Gpc}',
  '\\Gyr': '\\,\\mathrm{Gyr}',
  '\\Om': '\\Omega_{\\mathrm m}',
  '\\Or': '\\Omega_{\\mathrm r}',
  '\\OL': '\\Omega_\\Lambda',
  '\\Ok': '\\Omega_k',
  '\\Ob': '\\Omega_{\\mathrm b}',
  '\\Oc': '\\Omega_{\\mathrm c}',
  '\\rhoc': '\\rho_{\\mathrm c}',
}

function texToHtml(tex: string, display: boolean) {
  return katex.renderToString(tex, {
    displayMode: display,
    throwOnError: false,
    strict: false,
    output: 'htmlAndMathml',
    macros: { ...MACROS },
  })
}

export function MathSpan({ children }: { children: string }) {
  return <span className="cos-math" dangerouslySetInnerHTML={{ __html: texToHtml(children, false) }} />
}

export function Eq({ children }: { children: string }) {
  return <div className="cos-eq" dangerouslySetInnerHTML={{ __html: texToHtml(children, true) }} />
}

const SECTION_NUMBERS: Record<string, string> = {
  'sec:intro': '0',
  'sec:expansion': '1',
  'sec:geometry': '2',
  'sec:friedmann': '3',
  'sec:distances': '4',
  'sec:thermal': '5',
  'sec:cmb': '6',
  'sec:darkmatter': '7',
  'sec:darkenergy': '8',
  'sec:inflation': '9',
  'sec:structure': '10',
  'sec:inventory': '11',
  'sec:playbook': '12',
  'sec:practice': '13',
  'sec:constants': 'A',
  'sec:formulas': 'B',
  'sec:refs': 'References',
}

const OBJECT_LABELS: Record<string, string> = {
  'tab:params': 'Table 1',
  'tab:dist': 'Table 2',
  'fig:density': 'Figure 1',
  'fig:scale-factor': 'Figure 2',
  'fig:distances': 'Figure 3',
  'fig:hubble': 'Figure 4',
  'fig:timeline': 'Figure 5',
  'fig:planck': 'Figure 6',
  'fig:cmb': 'Figure 7',
  'fig:rotation': 'Figure 8',
}

function refText(label: string): string {
  if (label in SECTION_NUMBERS) return `§${SECTION_NUMBERS[label]}`
  return OBJECT_LABELS[label] ?? label
}

const ACCENTS: Record<string, Record<string, string>> = {
  '^': { i: 'î', e: 'ê', a: 'â', o: 'ô', u: 'û' },
  "'": { e: 'é', a: 'á', i: 'í', o: 'ó', u: 'ú', c: 'ć', n: 'ń' },
  '`': { e: 'è', a: 'à', o: 'ò', u: 'ù' },
  '"': { o: 'ö', u: 'ü', a: 'ä', e: 'ë', i: 'ï' },
}

function findClosingBrace(src: string, from: number): number {
  let depth = 1
  for (let i = from; i < src.length; i += 1) {
    if (src[i] === '\\') {
      i += 1
      continue
    }
    if (src[i] === '{') depth += 1
    else if (src[i] === '}') {
      depth -= 1
      if (depth === 0) return i
    }
  }
  return src.length
}

function parse(src: string, prefix: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let buffer = ''
  let key = 0

  const push = (node: ReactNode) => {
    if (buffer) {
      nodes.push(buffer)
      buffer = ''
    }
    nodes.push(node)
  }

  let i = 0
  while (i < src.length) {
    const ch = src[i]

    if (ch === '$') {
      const end = src.indexOf('$', i + 1)
      if (end > i + 1) {
        push(<MathSpan key={`${prefix}-m${key}`}>{src.slice(i + 1, end)}</MathSpan>)
        key += 1
        i = end + 1
        continue
      }
    }

    if (ch === '\\') {
      const rest = src.slice(i)

      const styled = /^\\(emph|textbf|textit|texttt)\{/.exec(rest)
      if (styled) {
        const open = i + styled[0].length
        const close = findClosingBrace(src, open)
        const inner = src.slice(open, close)
        const kids = parse(inner, `${prefix}-${key}`)
        key += 1
        if (styled[1] === 'textbf') push(<strong key={`${prefix}-b${key}`}>{kids}</strong>)
        else if (styled[1] === 'texttt') push(<code key={`${prefix}-c${key}`}>{kids}</code>)
        else push(<em key={`${prefix}-i${key}`}>{kids}</em>)
        i = close + 1
        continue
      }

      const sectionRef = /^\\S\\ref\{([^}]+)\}/.exec(rest)
      if (sectionRef) {
        push(
          <a className="cos-ref" href={`#${anchorId(sectionRef[1])}`} key={`${prefix}-r${key}`}>
            {refText(sectionRef[1])}
          </a>,
        )
        key += 1
        i += sectionRef[0].length
        continue
      }

      const ref = /^\\ref\{([^}]+)\}/.exec(rest)
      if (ref) {
        push(
          <a className="cos-ref" href={`#${anchorId(ref[1])}`} key={`${prefix}-r${key}`}>
            {refText(ref[1])}
          </a>,
        )
        key += 1
        i += ref[0].length
        continue
      }

      if (rest.startsWith('\\checkmark')) {
        buffer += '\u2713'
        i += '\\checkmark'.length
        continue
      }

      const accent = /^\\([\^'`"])(?:\{([A-Za-z])\}|([A-Za-z]))/.exec(rest)
      if (accent) {
        const letter = (accent[2] ?? accent[3]) as string
        buffer += ACCENTS[accent[1]]?.[letter] ?? letter
        i += accent[0].length
        continue
      }

      const escaped = /^\\([&%_#$])/.exec(rest)
      if (escaped) {
        buffer += escaped[1]
        i += 2
        continue
      }

      if (rest.startsWith('\\S')) {
        buffer += '\u00A7'
        i += 2
        continue
      }

      if (rest.startsWith('\\ ')) {
        buffer += ' '
        i += 2
        continue
      }

      if (/^\\[,;:!]/.test(rest)) {
        i += 2
        continue
      }

      i += 1
      continue
    }

    if (ch === '~') {
      buffer += '\u00A0'
      i += 1
      continue
    }

    if (ch === '-') {
      if (src.startsWith('---', i)) {
        buffer += '\u2014'
        i += 3
        continue
      }
      if (src.startsWith('--', i)) {
        buffer += '\u2013'
        i += 2
        continue
      }
    }

    if (ch === '[') {
      const cite = /^\[R\d+b?(?:,\s?R\d+b?)*\]/.exec(src.slice(i))
      if (cite) {
        const ids = cite[0].slice(1, -1).split(',').map((part) => part.trim())
        push(
          <span className="cos-cite" key={`${prefix}-cite${key}`}>
            {'['}
            {ids.map((id, index) => (
              <Fragment key={id}>
                {index > 0 ? ', ' : ''}
                <a className="cos-ref" href={`#ref-${id}`}>
                  {id}
                </a>
              </Fragment>
            ))}
            {']'}
          </span>,
        )
        key += 1
        i += cite[0].length
        continue
      }
    }

    buffer += ch
    i += 1
  }

  if (buffer) nodes.push(buffer)
  return nodes
}

export function P({ children }: { children: string }) {
  return <p className="cos-p">{parse(children, 'p')}</p>
}

export function Prose({ text }: { text: string }) {
  const paragraphs = text.split(/\n\s*\n/).map((part) => part.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean)
  return (
    <>
      {paragraphs.map((paragraph, index) => (
        <p className="cos-p" key={`${paragraph.slice(0, 24)}-${index}`}>
          {parse(paragraph, `para${index}`)}
        </p>
      ))}
    </>
  )
}

export function Rich({ children }: { children: string }) {
  return <>{parse(children, 'rich')}</>
}
