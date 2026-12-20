import { dayKey, daysFromToday } from './dates'

export const activities = {
  climbing: 'Climb',
  cardio: 'Run',
  circuit: 'Circuit',
  mobility: 'Mobility',
}

export const areas = {
  strength: 'Strength and power',
  stamina: 'Climbing stamina',
  aerobic: 'Aerobic base',
  flexibility: 'Flexibility',
  balance: 'Balance and technique',
}

export const grades = {
  routes: [
    '5.4', '5.5', '5.6', '5.7', '5.8', '5.9',
    ...[10, 11, 12, 13, 14, 15].flatMap(n => [...'abcd'].map(letter => `5.${n}${letter}`)),
  ],
  boulders: ['VB', ...Array.from({ length: 18 }, (_, index) => 'V' + index)],
}

export function newId() {
  return crypto.randomUUID?.() ?? crypto.getRandomValues(new Uint32Array(4)).join('-')
}

export function formatDay(key) {
  return new Date(key + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric',
  })
}

export function plannedMinutes(plans, days) {
  return plans.reduce((sum, plan) => days.includes(plan.date) ? sum + Number(plan.minutes) : sum, 0)
}

// Calendar-week projection uses only remaining plans. A linked log replaces its plan.
export function currentWeek(log) {
  const today = dayKey()
  const days = daysFromToday(-((new Date().getDay() + 6) % 7), 7)
  const sessions = log.sessions.filter(s => days.includes(s.date) && s.date <= today)
  const completed = new Set(log.sessions.map(s => s.planId).filter(Boolean))
  const upcoming = log.plans
    .filter(plan => plan.date >= today && !completed.has(plan.id))
    .sort((a, b) => a.date.localeCompare(b.date))
  const actual = sessions.reduce((total, s) => total + Number(s.duration), 0)
  const projected = actual + plannedMinutes(upcoming, days)
  return { days, actual, projected, upcoming, completed, sessions }
}
