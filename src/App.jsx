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
        onClick={() => 
          setCount(
            (currentValue) => currentValue + Math.floor(Math.random()*10))}>
        Sumar 5
      </button>
    </main>
  )
}

export default App
