/*
 * App renders a small counter screen. It initializes the displayed count to
 * 100 with React state, then shows the current value and a button. Each button
 * click adds 5 to the previous value. The counter value is re-rendered whenever
 * the state changes. The component uses App.css for its styling.
 */
import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(100)

  return (
    <main className="counter-screen">
      <div className="counter-value">{count}</div>
      <button
        type="button"
        className="counter"
        onClick={() => setCount((currentValue) => currentValue + 5)}>
        Sumar 5
      </button>
    </main>
  )
}

export default App
