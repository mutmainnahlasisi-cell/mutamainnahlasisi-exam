import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Counter from './components/Counter'
import StudentCard from './components/StudentCard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <div>
    <Counter></Counter>
    <StudentCard></StudentCard>
  </div>
    </>
  )
}

export default App
