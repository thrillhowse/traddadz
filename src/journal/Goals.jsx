import { Check, Undo2 } from 'lucide-react'
import { areas, newId } from './training'
import { Remove } from './Controls'

export default function Goals({ log, week, update }) {
  const { goals, areaTargets = {} } = log

  function add(event) {
    event.preventDefault()
    const name = new FormData(event.currentTarget).get('goal').trim()
    if (!name) return
    update({ goals: [...goals, { id: newId(), name, done: false }] })
    event.currentTarget.reset()
  }

  function saveTargets(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const targets = Object.fromEntries(Object.keys(areas).map(key => [key, Number(fields.get(key))]))
    update({ areaTargets: targets })
    event.currentTarget.closest('details').open = false
  }

  function remove(id) {
    if (window.confirm('Delete this goal?')) update({ goals: goals.filter(goal => goal.id !== id) })
  }

  return (
    <div className="td-stack">
      <section className="td-card">
        <h2 className="td-h2">Development areas</h2>
        <p className="td-small td-muted">This week, each selected area receives the full minutes of a tagged session.</p>
        <div className="td-list">
          {Object.entries(areas).map(([key, label]) => {
            const minutes = week.sessions.filter(s => s.areas?.includes(key))
              .reduce((sum, s) => sum + Number(s.duration), 0)
            const target = areaTargets[key]
            const progress = target ? Math.min(1, minutes / target) : 0
            return (
              <div key={key} className="td-row">
                <div className={`td-ring ${progress === 1 ? 'td-ring--done' : ''}`}
                     style={{ '--c': `var(--td-area-${key})`, '--p': progress }}>
                  <span>{minutes}</span>
                </div>
                <div className="td-row__main">
                  <span className="td-row__title td-key" style={{ '--c': `var(--td-area-${key})` }}>{label}</span>
                  <span className="td-row__meta">
                    {target ? `${minutes} / ${target} min · ${Math.max(0, target - minutes)} min left` : `${minutes} min logged`}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
        <details>
          <summary>Set weekly area targets</summary>
          <form className="td-stack" onSubmit={saveTargets}>
            {Object.entries(areas).map(([key, label]) => (
              <label key={key} className="td-field">{label} (min)
                <input className="td-input" name={key} type="number" min="1" defaultValue={areaTargets[key] || ''} />
              </label>
            ))}
            <button className="td-btn td-btn--primary">Save targets</button>
          </form>
        </details>
      </section>
      <section className="td-card">
        <h2 className="td-h2">Climbing goals</h2>
        <form className="td-stack" onSubmit={add}>
          <label className="td-field">New goal
            <input className="td-input" name="goal" maxLength={120} required placeholder="e.g. Send my first V4" />
          </label>
          <button className="td-btn td-btn--primary">Add goal</button>
        </form>
        <div className="td-list">
          {goals.map(goal => (
            <div className="td-row" key={goal.id}>
              <div className="td-row__main">
                <span className="td-row__title">{goal.name}</span>
                <span className="td-row__meta">{goal.done ? 'Done' : 'In progress'}</span>
              </div>
              <button className="td-icon-btn" aria-label={goal.done ? 'Reopen' : 'Mark done'}
                      onClick={() => update({ goals: goals.map(g => g === goal ? { ...g, done: !g.done } : g) })}>
                {goal.done ? <Undo2 /> : <Check />}
              </button>
              <Remove label={goal.name} onClick={() => remove(goal.id)} />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
