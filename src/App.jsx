import { useState, useEffect } from 'react'
import './App.css'
import Login from './pages/login.jsx'
import Signup from './pages/signup.jsx'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [path, setPath] = useState(typeof window !== 'undefined' ? window.location.pathname : '/login')

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  function navigate(to) {
    if (to === path) return
    window.history.pushState(null, '', to)
    setPath(to)
  }

  function handleLogin() {
    setIsLoggedIn(true)
    navigate('/')
  }

  if (isLoggedIn) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Welcome, User!</h2>
        <button onClick={() => { setIsLoggedIn(false); navigate('/login') }}>Log out</button>
      </div>
    )
  }

  return (
    <div>
      {path === '/signup' ? (
        <Signup navigate={navigate} />
      ) : (
        <Login onLogin={handleLogin} navigate={navigate} />
      )}
    </div>
  )
}

export default App