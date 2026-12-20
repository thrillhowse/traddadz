import { useState } from 'react'
import { Undo2 } from 'lucide-react'
import { Segments } from './Controls'
import { grades } from './training'

export default function Ladder({ profile, attempts, onChange }) {
  const [kind, setKind] = useState(attempts.at(-1)?.kind ?? 'routes')
  const [expanded, setExpanded] = useState(false)
  const max = profile?.[kind]
  const list = grades[kind]
  const centre = Math.max(3, list.indexOf(max))
  const start = Math.min(centre - 3, list.length - 6)
  const visible = expanded ? list : list.slice(start, start + 6)
  const sent = attempts.filter(a => a.sent).length

  function count(grade, sent) {
    onChange([...attempts, { kind, grade, sent }])
  }

  return (
    <section className="td-stack">
      <div className="td-between">
        <h2 className="td-h2">Grade ladder</h2>
        <button type="button" className="td-link" disabled={!attempts.length}
                onClick={() => onChange(attempts.slice(0, -1))}>
          <Undo2 size={17} />Undo
        </button>
      </div>
      <Segments label="Climb type" options={{ routes: 'Routes', boulders: 'Boulders' }}
                value={kind} onChange={setKind} />
      <p className="td-small td-muted" role="status">
        {attempts.length} attempts · {sent} sent · {attempts.length - sent} falls
        {max && ` · Max ${max}`}
      </p>
      <div className="td-ladder">
        {visible.map(grade => {
          const entries = attempts.filter(a => a.grade === grade)
          const sends = entries.filter(a => a.sent).length
          return (
            <div key={grade} className={`td-rung ${grade === max ? 'td-rung--max' : ''}`}>
              <span className="td-rung__grade">{grade}</span>
              <span className="td-rung__count">{sends}/{entries.length} sent</span>
              <button type="button" className="td-rung__fell" aria-label={`Fell ${grade}`}
                      onClick={() => count(grade, false)}>Fell</button>
              <button type="button" className="td-rung__sent" aria-label={`Sent ${grade}`}
                      onClick={() => count(grade, true)}>Sent</button>
            </div>
          )
        })}
      </div>
      <button type="button" className="td-btn td-btn--ghost" onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Show fewer grades' : 'Show all grades'}
      </button>
    </section>
  )
}
