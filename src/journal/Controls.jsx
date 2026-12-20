import { Bike, Dumbbell, Footprints, MountainSnow, PersonStanding, Trash2 } from 'lucide-react'

const icons = { climbing: MountainSnow, cardio: Footprints, circuit: Dumbbell, mobility: PersonStanding }

export function ActivityIcon({ type }) {
  const Icon = icons[type] || Bike
  return <span className="td-icon"><Icon size={22} aria-hidden="true" /></span>
}

export function Remove({ label, onClick }) {
  return (
    <button type="button" aria-label={`Delete ${label}`} className="td-icon-btn" onClick={onClick}>
      <Trash2 size={19} />
    </button>
  )
}

export function Segments({ label, options, value, onChange }) {
  return (
    <div className="td-seg" role="group" aria-label={label}>
      {Object.entries(options).map(([key, text]) => (
        <button key={key} type="button" aria-pressed={key === value} onClick={() => onChange(key)}>
          {text}
        </button>
      ))}
    </div>
  )
}

export function PageTitle({ children, eyebrow }) {
  return (
    <header className="td-title">
      <p className="td-eyebrow">{eyebrow}</p>
      <h1 className="td-display td-display--xl">{children}</h1>
    </header>
  )
}
