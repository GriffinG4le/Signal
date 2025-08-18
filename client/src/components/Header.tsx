import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container nav">
        <div className="brand">SIGNAL</div>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Tech Stack</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  )
}



