import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ColegeDeatils from './components/CollegeDetails'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ColegeDeatils/>
    </>
  )
}

export default App
