import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <NavLink to="/" className="brand">
          Field Notes
        </NavLink>
        <nav className="site-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            Writing
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            About
          </NavLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
