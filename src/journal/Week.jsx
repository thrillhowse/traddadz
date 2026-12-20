import { ArrowRight, CalendarDays, ChevronRight, Plus } from 'lucide-react'
import { Link } from 'react-router'
import { PageTitle, ActivityIcon } from './Controls'
import { summarizeWeek } from './dates'
import { formatDay } from './training'
import Inspiration from './Inspiration'
import Goals from './Goals'
import Sessions from './Sessions'

function Skyline() {
  return (
    <svg className="td-skyline" viewBox="0 0 360 200" aria-hidden="true">
      <circle cx="234" cy="108" r="92" fill="var(--td-rust)" />
      <circle cx="234" cy="108" r="74" fill="var(--td-ember)" />
      <circle cx="234" cy="108" r="56" fill="var(--td-gold)" />
      <path fill="var(--td-navy-2)" d="M0 175L88 128 110 137 161 79 173 86 198 64 222 96 234 91 303 160 360 107V200H0Z" />
      <path fill="var(--td-cream)" d="M119 127L161 79 173 86 198 64 222 96 234 91 262 119 236 104 215 110 198 76 182 109 176 101 159 116 166 94Z" />
      <path fill="var(--td-navy)" d="M0 177L82 163 135 148 162 156 237 127 272 105 282 106 312 78 333 72 360 51V200H0Z" />
      <g fill="var(--td-navy)">
        {[0, 1, 2, 3, 4, 5].map(i => (
          <path key={i} transform={`translate(${229 + i * 26},${132 - i * 13}) scale(${0.55 + i % 3 * 0.21})`}
                d="M0 -50L-9 -30H-4L-13 -16H-7L-16 0H16L7 -16H13L4 -30H9Z" />
        ))}
      </g>
      <path d="M62 177H270 M174 185H306 M110 169H218" stroke="var(--td-cream)" opacity=".5" />
    </svg>
  )
}

function Stats({ week }) {
  return (
    <div className="td-stats">
      {Object.entries({ Sessions: week.count, Minutes: week.minutes, Climbs: week.climbs }).map(([label, n]) => (
        <div className="td-stat" key={label}>
          <span className="td-stat__value">{n}</span>
          <span className="td-stat__label">{label}</span>
        </div>
      ))}
    </div>
  )
}

function Volume({ week }) {
  const max = Math.max(1, ...week.days.map(day => day.minutes))
  return (
    <section className="td-card">
      <div className="td-between">
        <h2 className="td-h2">Training volume</h2>
        <span className="td-small td-muted">Last 7 days</span>
      </div>
      <Stats week={week} />
      <div className="td-chart" aria-label="Training minutes per day">
        {week.days.map(({ date, minutes, cardio, climbing, other }) => (
          <div key={date} className="td-column" title={`${formatDay(date)} · ${minutes} min`}>
            <span className="td-num td-small">{minutes}</span>
            <div className="td-column__fill">
              {[cardio, climbing, other].map((n, i) => (
                <div key={i} style={{ '--p': n / max }} />
              ))}
            </div>
            <span className="td-muted td-small">{formatDay(date).slice(0, 3)}</span>
          </div>
        ))}
      </div>
      <div className="td-chips">
        <span className="td-key">Cardio</span>
        <span className="td-key td-key--climb">Climbing</span>
        {week.days.some(day => day.other) && <span className="td-key td-key--other">Other</span>}
      </div>
    </section>
  )
}

function Tracker({ week, target }) {
  const { days, actual, projected } = week
  const scale = Math.max(1, target || projected)
  return (
    <section className="td-card">
      <div className="td-between">
        <h2 className="td-h2">This week</h2>
        <Link className="td-link" to="/plan">{target ? `Target ${target} min` : 'Set target'}<ChevronRight size={16} /></Link>
      </div>
      <p className="td-muted td-small">{formatDay(days[0])} – {formatDay(days[6])}</p>
      {Object.entries({ Actual: actual, Projected: projected }).map(([label, value]) => (
        <div className="td-track" key={label}>
          <div className="td-between td-small">{label}<span className="td-num">{value} min</span></div>
          <div className="td-bar" style={{ '--p': Math.min(value / scale, 1) }} />
        </div>
      ))}
      <p className="td-small td-muted">Projected minutes include your remaining plans this week.</p>
    </section>
  )
}

export function Home({ log, week, openPicker }) {
  const next = week.upcoming[0]
  return (
    <>
      <section className="td-card td-card--navy td-hero">
        <Skyline />
        <div className="td-hero__copy">
          <p className="td-eyebrow">Training journal</p>
          <h1 className="td-display td-display--xl">
            {log.profile?.name ? `Hi, ${log.profile.name.split(' ')[0]}` : 'Your training'}
          </h1>
          <button className="td-btn td-btn--accent" onClick={openPicker}>
            <Plus size={20} /> Log a session
          </button>
        </div>
      </section>
      <div className="td-columns">
        <div className="td-stack">
          <Tracker week={week} target={log.weeklyTarget} />
          <section className="td-card">
            <div className="td-between">
              <h2 className="td-h2">Up next</h2>
              <Link className="td-link" to="/plan">Plan <ArrowRight size={16} /></Link>
            </div>
            {next ? (
              <div className="td-row">
                <ActivityIcon type={next.type} />
                <div className="td-row__main">
                  <span className="td-row__title">{next.activity}</span>
                  <span className="td-row__meta">{formatDay(next.date)} · {next.minutes} min</span>
                </div>
                <Link className="td-btn td-btn--sm td-btn--ghost" to={`/log/${next.type}?plan=${next.id}`}>Log</Link>
              </div>
            ) : (
              <Link className="td-row td-muted" to="/plan">
                <CalendarDays size={22} />Plan your next session<ChevronRight size={18} />
              </Link>
            )}
          </section>
        </div>
        <div className="td-stack">
          <Volume week={summarizeWeek(log.sessions)} />
          <Inspiration />
        </div>
      </div>
    </>
  )
}

export function Progress({ log, week, update }) {
  return (
    <>
      <PageTitle eyebrow="Your training">Progress</PageTitle>
      <div className="td-columns">
        <div className="td-stack">
          <Volume week={summarizeWeek(log.sessions)} />
          <Tracker week={week} target={log.weeklyTarget} />
          <Sessions sessions={log.sessions} onChange={sessions => update({ sessions })} />
        </div>
        <Goals log={log} week={week} update={update} />
      </div>
    </>
  )
}
