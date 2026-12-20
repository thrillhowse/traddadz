import { useEffect, useRef, useState } from 'react'

export default function useJournal(account) {
  const [log, setLog] = useState(account.log)
  const [status, setStatus] = useState('ready')
  const queue = useRef(Promise.resolve())

  useEffect(() => {
    if (status !== 'saving' && status !== 'failed') return
    function warn(event) {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [status])

  function persist(snapshot) {
    setStatus('saving')
    // Each request carries the full log. Only the latest snapshot can mark it saved.
    const write = queue.current.then(() => account.save(snapshot))
    const completion = write.then(
      () => { if (queue.current === completion) setStatus('saved') },
      () => { if (queue.current === completion) setStatus('failed') },
    )
    queue.current = completion
  }

  function update(changes) {
    const next = { ...log, ...changes }
    setLog(next)
    persist(next)
  }

  return { log, status, update, retry: () => persist(log) }
}
