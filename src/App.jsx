import { useEffect, useState } from 'react'
import './App.css'

const lightOrder = ['red', 'yellow', 'green']
const durations = { red: 4, yellow: 2, green: 4 }
const uzColors = { red: 'Qizil', yellow: 'Sariq', green: 'Yashil' }

function App() {
  const [active, setActive] = useState('red')
  const [seconds, setSeconds] = useState(durations.red)
  const [running, setRunning] = useState(true)

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => {
      setSeconds((prev) => {
        const next = prev - 1
        if (next <= 0) {
          const idx = lightOrder.indexOf(active)
          const nextLight = lightOrder[(idx + 1) % lightOrder.length]
          setActive(nextLight)
          return durations[nextLight]
        }
        return next
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [running, active])

  useEffect(() => {
    setSeconds(durations[active])
  }, [active])

  const toggleRunning = () => setRunning((prev) => !prev)
  const reset = () => {
    setActive('red')
    setSeconds(durations.red)
    setRunning(false)
  }

  return (
    <div className="App">
      <h1>Svetafor</h1>
      <div className="traffic-light">
        {lightOrder.map((color) => (
          <div
            key={color}
            className={`light ${color} ${active === color ? 'active' : ''}`}
          >
            {active === color ? seconds : ''}
          </div>
        ))}
      </div>
      <div className="controls">
        <button onClick={toggleRunning}>{running ? 'To‘xtatish' : 'Boshlash'}</button>
        <button onClick={reset}>Qayta</button>
      </div>
      <p>Hozirgi rang: <strong>{uzColors[active]}</strong></p>
    </div>
  )
}

export default App
