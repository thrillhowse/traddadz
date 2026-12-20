import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router'
import { CalendarDays, ChartNoAxesColumn, House, Plus, TriangleAlert, UserRound, X } from 'lucide-react'
import { Mountain } from '../login/Logo'
import { ActivityIcon } from './Controls'
import useJournal from './useJournal'
import { activities, currentWeek } from './training'
import Planner from './Planner'
import SessionForm from './SessionForm'
import Profile from './Profile'
import { Home, Progress } from './Week'

function LogPicker({ close }) {
  const dialog = useRef(null)
  useEffect(() => {
    const sheet = dialog.current
    sheet.showModal()
    return () => sheet.close()
  }, [])

  return (
    <dialog ref={dialog} className="td-picker" aria-labelledby="picker-heading"
            onCancel={close} onClick={event => { if (event.target === dialog.current) close() }}>
      <div className="td-sheet">
        <div className="td-between">
          <h2 className="td-display td-display--lg" id="picker-heading">Log a session</h2>
          <button className="td-icon-btn" aria-label="Close" onClick={close}><X /></button>
        </div>
        <div className="td-pair">
          {Object.entries(activities).map(([key, name]) => (
            <Link key={key} className="td-choice" to={`/log/${key}`} onClick={close}>
              <ActivityIcon type={key} />{name}
            </Link>
          ))}
        </div>
      </div>
    </dialog>
  )
}

function Navigation({ open, setOpen }) {
  return (
    <>
      <nav className="td-tabbar" aria-label="Main">
        <NavLink className="td-tab" to="/" end><House />Home</NavLink>
        <NavLink className="td-tab" to="/plan"><CalendarDays />Plan</NavLink>
        <button className="td-tab td-tab--log" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <span className="td-tab__fab"><Plus /></span>Log
        </button>
        <NavLink className="td-tab" to="/progress"><ChartNoAxesColumn />Progress</NavLink>
        <NavLink className="td-tab" to="/me"><UserRound />Me</NavLink>
      </nav>
      {open && <LogPicker close={() => setOpen(false)} />}
    </>
  )
}

export default function Journal({ account, onSignOut }) {
  const { log, status, update, retry } = useJournal(account)
  const [open, setOpen] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const edit = params.get('edit')
  const week = currentWeek(log)
  const initials = log.profile?.name?.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase()

  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  async function signOut() {
    setLeaving(true)
    try {
      await account.signOut()
    } catch {
      // Clear the in-memory session even when offline.
    }
    onSignOut()
  }

  return (
    <>
      <header className="td-topbar">
        <Link className="td-topbar__brand" to="/">
          <svg viewBox="250 140 281 295" width="35" height="38" aria-hidden="true"><Mountain /></svg>
          TradDadz
        </Link>
        <span className="td-small td-muted" role="status">
          {leaving ? 'Signing out…' : status === 'saving' ? 'Saving…' : status === 'saved' && 'Saved'}
        </span>
        <Link className="td-avatar" to="/me" aria-label="My profile">{initials || <UserRound size={21} />}</Link>
      </header>
      {status === 'failed' && (
        <div className="td-flag td-flag--caution td-warning" role="alert">
          <TriangleAlert /> Save failed. Retry or export a backup from Me before leaving.
          <button className="td-btn td-btn--primary td-btn--sm" onClick={retry}>Retry save</button>
        </div>
      )}
      <main className="td-main" inert={leaving}>
        <Routes>
          <Route path="/" element={edit
            ? <Navigate to={`/edit/${encodeURIComponent(edit)}`} replace />
            : <Home log={log} week={week} openPicker={() => setOpen(true)} />} />
          <Route path="/plan" element={<Planner log={log} week={week} update={update} />} />
          <Route path="/progress" element={<Progress log={log} week={week} update={update} />} />
          <Route path="/me" element={<Profile log={log} update={update} signOut={signOut}
            disabled={leaving || status === 'saving' || status === 'failed'} />} />
          {['/edit/:id', '/log/:type'].map(path => (
            <Route key={path} path={path} element={
              <SessionForm key={pathname + params.toString()} log={log} update={update} />
            } />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Navigation open={open} setOpen={setOpen} />
    </>
  )
}
