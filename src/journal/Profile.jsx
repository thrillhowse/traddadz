import { useState } from 'react'
import { Download, LogOut } from 'lucide-react'
import { grades } from './training'
import { PageTitle, Segments } from './Controls'

function exportBackup(log) {
  const file = new Blob([JSON.stringify(log, null, 2)], { type: 'application/json' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = 'training-log-backup.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

export default function Profile({ log, update, signOut, disabled }) {
  const profile = log.profile ?? {}
  const [detail, setDetail] = useState(profile.detail || 'quick')

  function save(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    update({ profile: {
      ...profile,
      name: fields.get('name').trim(),
      routes: fields.get('routes'),
      boulders: fields.get('boulders'),
      detail,
    } })
  }

  return (
    <>
      <PageTitle eyebrow="Your account">Me</PageTitle>
      <div className="td-columns">
        <form className="td-card" onSubmit={save}>
          <h2 className="td-h2">Profile</h2>
          <label className="td-field">Name
            <input className="td-input" name="name" autoComplete="name" maxLength={60}
                   defaultValue={profile.name} placeholder="Your name" />
          </label>
          <div className="td-pair">
            {Object.entries(grades).map(([key, values]) => (
              <label key={key} className="td-field">{key === 'routes' ? 'Route max' : 'Boulder max'}
                <select className="td-input" name={key} defaultValue={profile[key]}>
                  <option value="">Not set</option>
                  {values.map(grade => <option key={grade}>{grade}</option>)}
                </select>
              </label>
            ))}
          </div>
          <p className="td-field">Logging detail</p>
          <Segments label="Logging detail" options={{ quick: 'Quick', tagged: 'Tagged', full: 'Full' }}
                    value={detail} onChange={setDetail} />
          <p className="td-muted td-small">Tagged opens the training tags. Full also opens notes.</p>
          <button className="td-btn td-btn--primary">Save profile</button>
        </form>
        <section className="td-card">
          <h2 className="td-h2">Training data</h2>
          <p className="td-muted">Your journal syncs to your account. Download a copy to keep a local backup.</p>
          <button className="td-btn td-btn--ghost" onClick={() => exportBackup(log)}>
            <Download size={19} />Export backup
          </button>
          <button className="td-btn td-btn--primary" onClick={signOut} disabled={disabled}>
            <LogOut size={19} />Sign out
          </button>
        </section>
      </div>
    </>
  )
}
