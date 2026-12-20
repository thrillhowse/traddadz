import { useEffect, useState } from 'react'

const quotes = [
  ["I think, therefore I climb.", "René Descartes"],
  [
    "To climb, or not to climb: that is the question.",
    "William Shakespeare",
  ],
  [
    "One small step for a climber, one giant reach for the next hold.",
    "Neil Armstrong",
  ],
  [
    "A journey of a thousand pitches begins with a single hold.",
    "Lao Tzu",
  ],
  ["I came, I saw, I climbed.", "Julius Caesar"],
  [
    "The only thing we have to fear is fear itself... and a slippery foothold.",
    "Franklin D. Roosevelt",
  ],
]

function pickQuote() {
  const index = Math.floor(Math.random() * quotes.length)
  try {
    return sessionStorage.getItem('tradDadzQuote') === String(index)
      ? (index + 1) % quotes.length
      : index
  } catch {
    return index
  }
}

export default function Inspiration() {
  const [index] = useState(pickQuote)
  const [quote, author] = quotes[index]

  useEffect(() => {
    try {
      sessionStorage.setItem('tradDadzQuote', String(index))
    } catch {
      // Storage may be unavailable in private browsing.
    }
  }, [index])

  return (
    <section className="td-card td-inspiration" aria-label="Climbing inspiration">
      <p className="td-eyebrow">Climbing inspiration</p>
      <blockquote className="td-h2">“{quote}”</blockquote>
      <p className="td-muted td-small">— Loosely after {author}</p>
    </section>
  )
}
