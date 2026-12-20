import { useState } from 'react'
import { Link } from 'react-router'
import { Check } from 'lucide-react'
import ActivityFields from './ActivityFields'
import { ActivityIcon, PageTitle, Remove } from './Controls'
import { dayKey, daysFromToday } from './dates'
import { formatDay, newId, plannedMinutes } from './training'

export default function Planner({ log, week, update }) {
  const { weeklyTarget: target, plans } = log
  const [draft, setDraft] = useState(target || '')
  const [type, setType] = useState('climbing')
  const dates = daysFromToday(0, 14)
  const sorted = [...plans].sort((a, b) => a.date.localeCompare(b.date))

  function add(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const plan = {
      id: newId(), type,
      activity: fields.get('activity').trim(),
      date: fields.get('date'),
      minutes: Number(fields.get('minutes')),
    }
    update({ plans: [...plans, plan] })
    event.currentTarget.reset()
  }

  function remove(id) {
    if (window.confirm('Delete this planned activity?')) {
      update({ plans: plans.filter(plan => plan.id !== id) })
    }
  }

  return (
    <>
      <PageTitle eyebrow="Training calendar">Plan</PageTitle>
      <div className="td-columns">
        <div className="td-stack">
          <section className="td-card">
            <h2 className="td-h2">Next 14 days</h2>
            {[dates.slice(0, 7), dates.slice(7)].map(days => {
              const total = plannedMinutes(plans, days)
              return (
                <div key={days[0]} className="td-track">
                  <span className="td-muted td-small">{formatDay(days[0])} – {formatDay(days[6])}</span>
                  <span className="td-num">{total}{target ? ` / ${target}` : ''} min planned</span>
                  {!!target && <div className="td-bar" style={{ '--p': Math.min(1, total / target) }} />}
                </div>
              )
            })}
            <form className="td-stack" onSubmit={e => {
              e.preventDefault()
              update({ weeklyTarget: Number(draft) || null })
            }}>
              <label className="td-field">Weekly target (minutes)
                <input className="td-input" type="number" min="1" placeholder="Optional"
                       value={draft} onChange={event => setDraft(event.target.value)} />
              </label>
              <div className="td-chips">
                <button className="td-btn td-btn--primary td-btn--sm">Set target</button>
                <button type="button" className="td-btn td-btn--ghost td-btn--sm"
                        onClick={() => { setDraft(''); update({ weeklyTarget: null }) }}>Clear</button>
              </div>
            </form>
          </section>
          <form className="td-card" onSubmit={add}>
            <h2 className="td-h2">Plan a session</h2>
            <ActivityFields type={type} setType={setType} planned />
            <button className="td-btn td-btn--primary">Plan activity</button>
          </form>
        </div>
        <section className="td-card">
          <h2 className="td-h2">Schedule</h2>
          {!plans.length && <p className="td-muted">Your planned sessions will appear here.</p>}
          <div className="td-list">
            {sorted.map(plan => {
              const done = week.completed.has(plan.id)
              const past = plan.date < dayKey() && !done
              return (
                <div key={plan.id} className={`td-row ${past ? 'td-row--faded' : ''}`}>
                  <ActivityIcon type={plan.type} />
                  <div className="td-row__main">
                    <span className="td-row__title">{plan.activity}</span>
                    <span className="td-row__meta">{formatDay(plan.date)} · {plan.minutes} min</span>
                  </div>
                  {done ? <Check aria-label="Logged" /> :
                    <Link className="td-link" to={`/log/${plan.type}?plan=${plan.id}`}>Log</Link>}
                  <Remove label={plan.activity} onClick={() => remove(plan.id)} />
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </>
  )
}
