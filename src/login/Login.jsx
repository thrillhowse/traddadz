import { useState } from 'react'
import { ArrowRight, TriangleAlert } from 'lucide-react'
import { signIn } from '../supabase'
import Logo from './Logo'

export default function Login({ onSignIn, signedOut }) {
  const [failed, setFailed] = useState(false)
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState(signedOut ? 'Signed out on this page.' : '')

  async function submit(event) {
    event.preventDefault()
    if (pending) return
    const form = event.currentTarget
    const fields = new FormData(form)
    setFailed(false)
    setPending(true)
    setMessage('Signing in…')
    try {
      const account = await signIn(fields.get('email').trim(), fields.get('password'))
      onSignIn(account)
    } catch {
      form.elements.password.value = ''
      setMessage('Sign-in or loading failed. Check credentials and project setup.')
      setFailed(true)
      setPending(false)
    }
  }

  return (
    <form className="td-login" aria-labelledby="loginTitle" method="post" onSubmit={submit}>
      <Logo />
      <div className="td-login__sheet">
        <div className="td-stack td-login__fields">
          <div>
            <h1 id="loginTitle" className="td-display td-display--lg">Welcome back</h1>
            <p className="td-muted">Sign in to log today's session.</p>
          </div>
          <label className="td-field">Email
            <input className="td-input" name="email" type="email" autoComplete="username"
                   placeholder="you@example.com" required />
          </label>
          <label className="td-field">Password
            <input className="td-input" name="password" type="password" autoComplete="current-password" required />
          </label>
          <button className="td-btn td-btn--primary" disabled={pending} type="submit">
            Sign in <ArrowRight size={20} color="var(--td-gold)" aria-hidden="true" />
          </button>
          <p role="status" className={failed ? 'td-flag td-flag--caution' : 'td-small td-muted'}>
            {failed && <TriangleAlert />}{message}
          </p>
        </div>
      </div>
      <div className="td-stripes" aria-hidden="true"><i /></div>
    </form>
  )
}
