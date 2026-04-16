import './App.css'
import { NavLink, Outlet } from 'react-router-dom'

function App() {
  return (
    <>
      <nav style={{ display: 'flex', gap: 8, padding: '0.75rem 1rem' }}>
        <NavLink to="/" style={({ isActive }) => ({ textDecoration: 'none', padding: '6px 14px', borderRadius: 999, background: isActive ? '#f0f0f0' : 'transparent', fontWeight: isActive ? 500 : 'normal' })}>Pokedex</NavLink>
        <NavLink to="/about" style={({ isActive }) => ({ textDecoration: 'none', padding: '6px 14px', borderRadius: 999, background: isActive ? '#f0f0f0' : 'transparent', fontWeight: isActive ? 500 : 'normal' })}>About us</NavLink>
      </nav>
      <div className="page-wrapper">
        <Outlet />
      </div>
    </>
  )
}

export default App
