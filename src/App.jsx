import './App.css'
import { useState } from 'react'
import Header from './components/Header'
import RoleSelector from './pages/RoleSelector'
import Home from './pages/Home'

function App() {
  const [showHome, setShowHome] = useState(true)

  return (
    <div className="app">
      <Header />
      {showHome ? (
        <Home onStart={() => setShowHome(false)} />
      ) : (
        <RoleSelector />
      )}
    </div>
  )
}

export default App
