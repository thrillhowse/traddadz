import { dayKey } from './dates'
import { activities } from './training'

export default function ActivityFields({ entry, type, setType, planned = false }) {
  return (
    <>
      <label className="td-field">Type
        <select className="td-input" name="type" value={type} onChange={e => setType(e.target.value, e.target.form)}>
          {Object.entries(activities).map(([key, name]) => (
            <option key={key} value={key}>
              {key === 'cardio' ? 'Run / cardio' : name}
            </option>
          ))}
        </select>
      </label>
      <label className="td-field">Activity
        <input className="td-input" name="activity" required maxLength={80} pattern=".*\S.*"
               defaultValue={entry?.activity ?? (planned ? '' : activities[type])}
               placeholder={activities[type]} />
      </label>
      <div className="td-pair">
        <label className="td-field">Date
          <input className="td-input" name="date" type="date" required
                 defaultValue={entry?.date ?? dayKey()} />
        </label>
        <label className="td-field">{planned ? 'Planned minutes' : 'Duration (min)'}
          <input className="td-input" name="minutes" type="number" min="1" required
                 defaultValue={entry?.duration ?? entry?.minutes} placeholder="45" />
        </label>
      </div>
    </>
  )
}
