import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home'
import Advanced from './pages/Advanced'
import './App.css'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app">
        <div className="topbar">
          <div className="topbar-inner">
            <NavLink to="/" className="brand" end>
              <span className="brand-mark" aria-hidden="true">+</span>
              <span className="brand-name">Practice setup guide</span>
            </NavLink>
            <nav className="topnav" aria-label="Main">
              <NavLink to="/" end className={({ isActive }) => (isActive ? 'toplink active' : 'toplink')}>
                Getting started
              </NavLink>
              <NavLink to="/advanced" className={({ isActive }) => (isActive ? 'toplink active' : 'toplink')}>
                How it works
              </NavLink>
            </nav>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/advanced" element={<Advanced />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
