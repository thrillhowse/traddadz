import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router'
import ActivityFields from './ActivityFields'
import Ladder from './Ladder'
import { PageTitle } from './Controls'
import { dayKey } from './dates'
import { activities, areas, newId } from './training'

export default function SessionForm({ log, update }) {
  const navigate = useNavigate()
  const { id, type: initial } = useParams()
  const [params] = useSearchParams()
  const session = log.sessions.find(s => s.id === id)
  const plan = log.plans.find(p => p.id === params.get('plan'))
  const entry = session ?? (plan && { ...plan, date: plan.date > dayKey() ? dayKey() : plan.date })
  const [type, setType] = useState(session?.type ?? plan?.type ?? initial)
  const [attempts, setAttempts] = useState(session?.attempts ?? [])
  const [tags, setTags] = useState(session?.areas ?? [])
  const [zone, setZone] = useState(session?.zone ?? '')
  const detail = log.profile?.detail || 'quick'
  const climbing = type === 'climbing'
  const ladder = climbing && attempts.length > 0
  const back = id ? '/progress' : plan ? '/plan' : '/'

  if (!Object.hasOwn(activities, type) || (id && !session)) return <Navigate to="/progress" replace />

  function submit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const entry = {
      ...session,
      id: session?.id ?? newId(),
      planId: session?.planId ?? plan?.id,
      type,
      activity: fields.get('activity').trim(),
      date: fields.get('date'),
      duration: Number(fields.get('minutes')),
      distance: fields.get('distance') ?? '',
      climbs: ladder ? String(attempts.length) : fields.get('climbs') ?? '',
      grade: ladder ? [...new Set(attempts.map(a => a.grade))].join(', ') : fields.get('grade')?.trim() ?? '',
      notes: fields.get('notes').trim(),
      areas: Object.keys(areas).filter(key => tags.includes(key)),
      zone: climbing ? zone : '',
      attempts: climbing ? attempts : [],
    }
    const sessions = session
      ? log.sessions.map(s => s.id === id ? entry : s)
      : [...log.sessions, entry]
    update({ sessions })
    navigate('/progress', { replace: true })
  }

  function changeType(next, form) {
    const field = form.elements.activity
    if (field.value === activities[type]) field.value = activities[next]
    setType(next)
  }

  return (
    <>
      <PageTitle eyebrow={session ? 'History' : 'New session'}>
        {session ? 'Edit session' : activities[type]}
      </PageTitle>
      <form className="td-logger td-stack" onSubmit={submit}>
        <div className={climbing ? 'td-columns' : 'td-stack'}>
          {climbing && <Ladder profile={log.profile} attempts={attempts} onChange={setAttempts} />}
          <div className="td-card">
            <ActivityFields type={type} setType={changeType} entry={entry} />
            {type === 'cardio' && (
              <label className="td-field">Distance (km, optional)
                <input className="td-input" name="distance" type="number" min="0" step="0.01"
                       defaultValue={session?.distance} placeholder="5" />
              </label>
            )}
            {climbing && !ladder && (
              <div className="td-pair">
                <label className="td-field">Climbs (optional)
                  <input className="td-input" name="climbs" type="number" min="0" defaultValue={session?.attempts?.length ? '' : session?.climbs} />
                </label>
                <label className="td-field">Grade (optional)
                  <input className="td-input" name="grade" maxLength={60} defaultValue={session?.attempts?.length ? '' : session?.grade} />
                </label>
              </div>
            )}
            <details open={detail !== 'quick' || Boolean(session?.areas?.length || session?.zone)}>
              <summary>Training tags</summary>
              <div className="td-chips">
                {Object.entries(areas).map(([key, name]) => (
                  <button key={key} type="button" className="td-chip" aria-pressed={tags.includes(key)}
                          onClick={() => setTags(tags.includes(key) ? tags.filter(t => t !== key) : [...tags, key])}>
                    <span className="td-key" style={{ '--c': `var(--td-area-${key})` }}>{name}</span>
                  </button>
                ))}
              </div>
              {climbing && (
                <>
                  <p className="td-field td-zone-title">Climbing zone</p>
                  <div className="td-chips">
                    {['Limit', 'Working', 'Volume'].map(name => (
                      <button key={name} type="button" className="td-chip" aria-pressed={zone === name}
                              onClick={() => setZone(zone === name ? '' : name)}>
                        <span className="td-key" style={{ '--c': `var(--td-zone-${name.toLowerCase()})` }}>{name}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </details>
            <details open={detail === 'full' || Boolean(session?.notes)}>
              <summary>Notes</summary>
              <textarea className="td-input" name="notes" aria-label="Session notes" maxLength={500}
                        defaultValue={session?.notes} placeholder="How did it feel?" />
            </details>
            <button className="td-btn td-btn--primary">{session ? 'Update session' : 'Save session'}</button>
            <Link className="td-btn td-btn--ghost" to={back} replace>{session ? 'Cancel edit' : 'Cancel'}</Link>
          </div>
        </div>
      </form>
    </>
  )
}
