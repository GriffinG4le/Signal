import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div>© 2025</div>
        <div className="footer-links">
          <Link to="/about">About</Link>
          <Link to="/services">Tech Stack</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  )
}



