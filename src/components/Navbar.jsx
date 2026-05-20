import { useState } from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  const [isActive, setIsActive] = useState(false)

  return (
    <nav className="navbar is-dark" role="navigation" aria-label="main navigation">
      <div className="navbar-brand">
        <NavLink to="/" className="navbar-item" onClick={() => setIsActive(false)}>
          <strong className="has-text-warning">Simpsons API</strong>
        </NavLink>

        <button
          className={`navbar-burger ${isActive ? 'is-active' : ''}`}
          aria-label="menu"
          aria-expanded={isActive}
          onClick={() => setIsActive(!isActive)}
          type="button"
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
      </div>

      <div className={`navbar-menu ${isActive ? 'is-active' : ''}`}>
        <div className="navbar-end">
          <NavLink
            to="/characters"
            className={({ isActive: active }) =>
              `navbar-item${active ? ' is-active' : ''}`
            }
            onClick={() => setIsActive(false)}
          >
            Personajes
          </NavLink>

          <NavLink
            to="/episodes"
            className={({ isActive: active }) =>
              `navbar-item${active ? ' is-active' : ''}`
            }
            onClick={() => setIsActive(false)}
          >
            Episodios
          </NavLink>

          <NavLink
            to="/locations"
            className={({ isActive: active }) =>
              `navbar-item${active ? ' is-active' : ''}`
            }
            onClick={() => setIsActive(false)}
          >
            Locaciones
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
