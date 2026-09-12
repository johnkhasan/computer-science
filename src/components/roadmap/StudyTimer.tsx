import { useCallback, useEffect, useRef, useState } from 'react'
import { t } from '../../data/ui'
import type { Lang } from '../../types'

interface TimerMode {
  id: string
  focus: number
  rest: number
}

/* Spec §14: the learner picks 25/5 or 50/10. */
const MODES: TimerMode[] = [
  { id: '25/5', focus: 25, rest: 5 },
  { id: '50/10', focus: 50, rest: 10 },
]

function format(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds)
  const mm = Math.floor(s / 60)
  const ss = s % 60
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`
}

export default function StudyTimer({
  lang,
  onLogSession,
}: {
  lang: Lang
  /** Called with completed focus minutes (and the ISO time the phase started). */
  onLogSession: (minutes: number, startedAt: string) => void
}) {
  const [mode, setMode] = useState<TimerMode>(MODES[0])
  const [phase, setPhase] = useState<'focus' | 'break'>('focus')
  const [secondsLeft, setSecondsLeft] = useState(MODES[0].focus * 60)
  const [running, setRunning] = useState(false)
  const [logged, setLogged] = useState<number | null>(null)
  const startedAtRef = useRef<string | null>(null)

  const phaseSeconds = (phase === 'focus' ? mode.focus : mode.rest) * 60

  const stop = useCallback(
    (log: boolean) => {
      setRunning(false)
      const elapsedMinutes = Math.round((phaseSeconds - secondsLeft) / 60)
      if (log && phase === 'focus' && elapsedMinutes >= 1) {
        onLogSession(elapsedMinutes, startedAtRef.current ?? new Date().toISOString())
        setLogged(elapsedMinutes)
      }
      startedAtRef.current = null
      setSecondsLeft(phaseSeconds)
    },
    [onLogSession, phase, phaseSeconds, secondsLeft],
  )

  // Countdown. A phase that runs to zero logs itself and flips focus <-> break.
  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1
        window.clearInterval(id)
        setRunning(false)
        if (phase === 'focus') {
          onLogSession(mode.focus, startedAtRef.current ?? new Date().toISOString())
          setLogged(mode.focus)
          startedAtRef.current = null
          setPhase('break')
          return mode.rest * 60
        }
        setPhase('focus')
        return mode.focus * 60
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [running, phase, mode, onLogSession])

  const start = () => {
    if (!startedAtRef.current) startedAtRef.current = new Date().toISOString()
    setLogged(null)
    setRunning(true)
  }

  const chooseMode = (m: TimerMode) => {
    setMode(m)
    setPhase('focus')
    setRunning(false)
    startedAtRef.current = null
    setSecondsLeft(m.focus * 60)
  }

  const pct = phaseSeconds ? ((phaseSeconds - secondsLeft) / phaseSeconds) * 100 : 0

  return (
    <section className="study-timer" aria-label={t(lang, 'rmStartSession')}>
      <div className="timer-modes" role="group" aria-label="Timer mode">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            className={mode.id === m.id ? 'active' : ''}
            aria-pressed={mode.id === m.id}
            onClick={() => chooseMode(m)}
          >
            {m.id}
          </button>
        ))}
      </div>
      <div className={`timer-display${running ? ' running' : ''}`}>
        <span className="timer-phase">
          {phase === 'focus' ? t(lang, 'rmFocus') : t(lang, 'rmBreak')}
        </span>
        <output className="timer-clock" aria-live="polite">
          {format(secondsLeft)}
        </output>
        <div className="mini-bar timer-bar">
          <span style={{ width: `${pct}%` }}></span>
        </div>
      </div>
      <div className="timer-actions">
        {running ? (
          <button type="button" className="btn-primary" onClick={() => setRunning(false)}>
            {t(lang, 'rmPause')}
          </button>
        ) : (
          <button type="button" className="btn-primary" onClick={start}>
            {secondsLeft === phaseSeconds ? t(lang, 'rmStartSession') : t(lang, 'rmResumeTimer')}
          </button>
        )}
        <button type="button" className="btn-ghost" onClick={() => stop(true)}>
          {t(lang, 'rmStopSession')}
        </button>
        <button type="button" className="btn-ghost" onClick={() => stop(false)}>
          {t(lang, 'rmResetTimer')}
        </button>
      </div>
      {logged !== null && (
        <p className="timer-logged" role="status">
          {t(lang, 'rmSessionLogged')}: {logged} min
        </p>
      )}
    </section>
  )
}
