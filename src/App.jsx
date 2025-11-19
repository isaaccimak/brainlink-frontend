import { useState, useEffect } from 'react'
import './App.css'
import DataDisplay from './components/DataDisplay'

function App() {
  const [data, setData] = useState(null)

  useEffect(() => {
    const interval = setInterval(() => {
      fetch('http://localhost:8000/data')
        .then(res => res.json())
        .then(data => setData(data))
        .catch(err => console.error("Error fetching data:", err))
    }, 100)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="app-container">
      <header>
        <h1>BrainLink Visualizer</h1>
      </header>
      <main>
        <DataDisplay data={data} />
      </main>
    </div>
  )
}

export default App
