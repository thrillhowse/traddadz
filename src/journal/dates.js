// Use local calendar days so late evening entries keep the user's date.
export function dayKey(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

export function daysFromToday(offset, count) {
  const today = new Date()
  today.setHours(12, 0, 0, 0)
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() + offset + index)
    return dayKey(date)
  })
}

export function summarizeWeek(sessions) {
  const days = daysFromToday(-6, 7).map(date => ({ date, minutes: 0, cardio: 0, climbing: 0, other: 0 }))
  const week = { days, count: 0, minutes: 0, climbs: 0 }
  for (const session of sessions) {
    const day = days.find(item => item.date === session.date)
    if (!day) continue
    const duration = Number(session.duration) || 0
    day.minutes += duration
    const group = ['climbing', 'cardio'].includes(session.type) ? session.type : 'other'
    day[group] += duration
    week.count++
    week.minutes += duration
    week.climbs += Number(session.climbs) || 0
  }
  return week
}
