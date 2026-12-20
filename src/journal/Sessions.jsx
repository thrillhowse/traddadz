import { useState } from 'react'
import { Link } from 'react-router'
import { ActivityIcon, Remove } from './Controls'
import { areas, formatDay } from './training'

function details(session) {
  const { date, duration, distance, climbs, grade, zone } = session
  const parts = [formatDay(date), `${duration} min`]
  if (distance != null && distance !== '') parts.push(`${distance} km`)
  if (climbs != null && climbs !== '') parts.push(`${climbs} climbs`)
  if (grade) parts.push(grade)
  if (zone) parts.push(zone)
  return parts.join(' · ')
}

export default function Sessions({ sessions, onChange }) {
  const [filter, setFilter] = useState('all')
  const visible = sessions
    .filter(session => filter === 'all' || session.type === filter)
    .sort((a, b) => b.date.localeCompare(a.date))

  function remove(id) {
    if (window.confirm('Delete this session?')) onChange(sessions.filter(s => s.id !== id))
  }

  return (
    <section className="td-card">
      <h2 className="td-h2">History</h2>
      <select className="td-input" aria-label="Filter sessions" value={filter}
              onChange={event => setFilter(event.target.value)}>
        <option value="all">All types</option>
        <option value="climbing">Climbing</option>
        <option value="cardio">Cardio</option>
        <option value="circuit">Circuit</option>
        <option value="mobility">Mobility</option>
      </select>
      {!visible.length && <p className="td-muted">No sessions to show.</p>}
      <div className="td-list">
        {visible.map(session => (
          <div className="td-row" key={session.id}>
            <ActivityIcon type={session.type} />
            <div className="td-row__main">
              <span className="td-row__title">{session.activity}</span>
              <span className="td-row__meta">{details(session)}</span>
              {session.areas?.map(key => (
                <span key={key} className="td-key" style={{ '--c': `var(--td-area-${key})` }}>{areas[key]}</span>
              ))}
              {session.notes && <p className="td-row__meta">{session.notes}</p>}
            </div>
            <Link className="td-link" to={`/edit/${encodeURIComponent(session.id)}`}>Edit</Link>
            <Remove label={session.activity} onClick={() => remove(session.id)} />
          </div>
        ))}
      </div>
    </section>
  )
}
