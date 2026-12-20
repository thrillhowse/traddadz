// Only public, browser-safe configuration belongs in VITE_* variables.
const url = import.meta.env.VITE_SUPABASE_URL || 'https://rwwwszjbjiepncoouvjf.supabase.co'
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_GOiq0iO9N3KhRXONiHoeCA_-pwQC2dD'

async function request(path, { body, token, headers } = {}) {
  const response = await fetch(url + path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: {
      apikey: key,
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...headers,
    },
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error(`Supabase request failed (${response.status})`)
  const text = await response.text()
  return text ? JSON.parse(text) : null
}

async function authenticate(grant, body) {
  const result = await request('/auth/v1/token?grant_type=' + grant, { body })
  if (!result?.access_token || !result.refresh_token) throw new Error('Invalid session')
  return {
    userId: result.user?.id,
    access: result.access_token,
    refresh: result.refresh_token,
    expiresAt: Date.now() + Number(result.expires_in) * 1000,
  }
}

export async function signIn(email, password) {
  let session = await authenticate('password', { email, password })
  const { userId } = session
  if (!userId) throw new Error('Missing user ID')

  // The journal serializes requests, including token refreshes, for this account.
  async function accessToken() {
    if (Date.now() >= session.expiresAt - 60000) {
      session = await authenticate('refresh_token', { refresh_token: session.refresh })
    }
    return session.access
  }

  const rows = await request(
    '/rest/v1/training_data?select=payload&user_id=eq.' + encodeURIComponent(userId),
    { token: await accessToken() },
  )
  if (!Array.isArray(rows) || rows.length > 1) throw new Error('Invalid training data')
  const log = rows.length ? rows[0].payload : { sessions: [], goals: [] }
  if (!Array.isArray(log?.sessions) || !Array.isArray(log.goals)) {
    throw new Error('Invalid training log')
  }

  return {
    log: { ...log, plans: Array.isArray(log.plans) ? log.plans : [] },
    async save(payload) {
      await request('/rest/v1/training_data?on_conflict=user_id', {
        body: { user_id: userId, payload },
        token: await accessToken(),
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      })
    },
    async signOut() {
      await request('/auth/v1/logout', { body: {}, token: await accessToken() })
    },
  }
}
