import { NavLink, Link } from 'react-router-dom'
import { Menu } from 'lucide-react'
import Logo from './Logo'

const links = [
  ['About', '/about'], ['Our Work', '/our-work'], ['Stories', '/stories'],
  ['Our Impact', '/impact'], ['Partners', '/partners'], ['Contact', '/contact']
]

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg site-nav sticky-top">
      <div className="container">
        <Logo />
        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <Menu size={27} />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            {links.map(([label, path]) => (
              <NavLink key={path} to={path} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{label}</NavLink>
            ))}
            <Link to="/donate" className="btn btn-warning nav-donate ms-lg-3">Donate <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </div>
    </nav>
  )
}